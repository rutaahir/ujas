import csv
from datetime import timedelta
from django.core.signing import BadSignature, SignatureExpired, TimestampSigner
from django.db.models import Avg, Q
from django.http import HttpResponse
from django.utils import timezone
from rest_framework import status
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.core.email_service import send_lead_confirmed_emails
from .models import Lead, LeadActivity, LeadAudio, LeadField, LeadFile, LeadPortalConfig
from .pipeline import enqueue_lead_extraction
from .serializers import LeadSerializer
from .validators import validate_email, validate_gstin, validate_phone

PORTAL_SIGNER = TimestampSigner(salt='ujas-lead-portal-session')
PORTAL_TOKEN_MAX_AGE = 60 * 60 * 12  # 12 hours
MAX_FILES = 10
MAX_FILE_BYTES = 15 * 1024 * 1024  # 15 MB


def issue_portal_token() -> str:
    return PORTAL_SIGNER.sign('authorized')


def verify_portal_token(request) -> bool:
    cfg = LeadPortalConfig.get_solo()
    if not cfg.require_passcode:
        return True
    token = request.headers.get('X-Lead-Portal-Token') or request.query_params.get('portal_token') or ''
    if not token:
        return False
    try:
        val = PORTAL_SIGNER.unsign(token, max_age=PORTAL_TOKEN_MAX_AGE)
        return val == 'authorized'
    except (BadSignature, SignatureExpired):
        return False


def _portal_guard(request):
    if not verify_portal_token(request):
        return Response({'success': False, 'message': 'Lead portal passcode required or session expired.'}, status=status.HTTP_401_UNAUTHORIZED)
    return None


# ==================== PORTAL PASSCODE AUTH (/lead) ====================
class LeadPortalAuthStatusView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        cfg = LeadPortalConfig.get_solo()
        return Response({
            'success': True,
            'data': {
                'portal_label': cfg.portal_label,
                'passcode_configured': bool(cfg.passcode_hash),
                'require_passcode': cfg.require_passcode,
                'authenticated': verify_portal_token(request),
                'hint': cfg.passcode_hint,
            },
        })


class LeadPortalVerifyView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        raw = str(request.data.get('passcode') or '').strip()
        cfg = LeadPortalConfig.get_solo()
        if not cfg.require_passcode:
            return Response({'success': True, 'data': {'token': issue_portal_token(), 'portal_label': cfg.portal_label}})
        if not cfg.passcode_hash:
            return Response(
                {'success': False, 'message': 'Passcode has not been configured yet by SuperAdmin.'},
                status=status.HTTP_403_FORBIDDEN,
            )
        if not cfg.verify_passcode(raw):
            return Response({'success': False, 'message': 'Invalid portal passcode.'}, status=status.HTTP_401_UNAUTHORIZED)
        return Response({
            'success': True,
            'data': {
                'token': issue_portal_token(),
                'portal_label': cfg.portal_label,
            },
        })


# ==================== INTAKE FLOW ENDPOINTS ====================
class LeadUploadView(APIView):
    permission_classes = [AllowAny]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def post(self, request):
        denied = _portal_guard(request)
        if denied:
            return denied

        files = request.FILES.getlist('files')
        audios = request.FILES.getlist('audio')
        if len(files) > MAX_FILES:
            return Response({'success': False, 'message': f'Maximum {MAX_FILES} files allowed.'}, status=400)
        for f in files:
            if f.size > MAX_FILE_BYTES:
                return Response({'success': False, 'message': f'{f.name} exceeds 15MB limit.'}, status=400)

        rep_name = str(request.data.get('rep_name') or '').strip()[:150]
        written_notes = str(request.data.get('written_notes') or '').strip()[:2000]
        if not files and not audios and not written_notes:
            return Response({'success': False, 'message': 'Please upload a file, record a voice note, or enter written notes.'}, status=400)

        lead = Lead.objects.create(
            rep_name=rep_name,
            written_notes=written_notes,
            status='PROCESSING',
            current_stage='Uploading',
            progress_pct=8,
            consent_accepted=True,
        )

        for f in files:
            LeadFile.objects.create(
                lead=lead,
                file=f,
                original_name=f.name,
                mime=f.content_type or '',
                size=f.size,
            )

        durations = request.data.getlist('audio_durations') if hasattr(request.data, 'getlist') else []
        for idx, a in enumerate(audios):
            dur = 0.0
            if idx < len(durations):
                try:
                    dur = max(0.0, float(durations[idx]))
                except (ValueError, TypeError):
                    dur = 0.0
            LeadAudio.objects.create(
                lead=lead,
                file=a,
                original_name=a.name or f'voice-note-{idx + 1}.webm',
                mime=a.content_type or 'audio/webm',
                size=a.size,
                duration_sec=dur,
            )

        LeadActivity.objects.create(
            lead=lead,
            actor=rep_name or 'portal_rep',
            action='LEAD_SUBMITTED',
            diff_json={'files': len(files), 'audios': len(audios)},
        )

        enqueue_lead_extraction(str(lead.id))
        return Response({
            'success': True,
            'data': {
                'lead_id': str(lead.id),
                'ref_id': lead.ref_id,
                'status': lead.status,
                'current_stage': lead.current_stage,
                'progress_pct': lead.progress_pct,
            },
        }, status=status.HTTP_201_CREATED)


class LeadStatusView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, lead_id):
        denied = _portal_guard(request)
        if denied:
            return denied
        lead = Lead.objects.filter(id=lead_id).first()
        if not lead:
            return Response({'success': False, 'message': 'Lead not found.'}, status=404)
        return Response({
            'success': True,
            'data': {
                'lead_id': str(lead.id),
                'ref_id': lead.ref_id,
                'status': lead.status,
                'current_stage': lead.current_stage,
                'progress_pct': lead.progress_pct,
                'overall_confidence': lead.overall_confidence,
                'error_message': lead.error_message,
            },
        })


class LeadDetailView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, lead_id):
        denied = _portal_guard(request)
        if denied:
            return denied
        lead = Lead.objects.filter(id=lead_id).first()
        if not lead:
            return Response({'success': False, 'message': 'Lead not found.'}, status=404)
        return Response({'success': True, 'data': LeadSerializer(lead, context={'request': request}).data})


class LeadFieldsPatchView(APIView):
    permission_classes = [AllowAny]

    EDITABLE = (
        'contact_person_name', 'designation', 'company_name', 'department',
        'primary_phone', 'primary_email', 'website', 'gst_number', 'pan',
        'cin', 'iec_code', 'drug_license_no', 'quantity', 'grade_spec',
        'destination', 'incoterm', 'urgency', 'lead_summary', 'written_notes',
    )

    def patch(self, request, lead_id):
        denied = _portal_guard(request)
        if denied:
            return denied
        lead = Lead.objects.filter(id=lead_id).first()
        if not lead:
            return Response({'success': False, 'message': 'Lead not found.'}, status=404)

        edits = request.data.get('fields') or request.data
        diff = {}
        for k in self.EDITABLE:
            if k in edits:
                new_val = str(edits.get(k) or '').strip()
                old_val = getattr(lead, k, '')
                if new_val != old_val:
                    setattr(lead, k, new_val)
                    diff[k] = {'from': old_val, 'to': new_val}
                    vstatus, vmsg = 'pass', 'Verified by human reviewer'
                    if k == 'primary_phone' and new_val:
                        vp = validate_phone(new_val)
                        vstatus, vmsg = ('pass' if vp['valid'] else 'fail'), vp['message']
                        if vp['valid']:
                            lead.primary_phone = vp['normalized']
                    elif k == 'primary_email' and new_val:
                        ve = validate_email(new_val)
                        vstatus, vmsg = ('pass' if ve['valid'] else 'warn'), ve['message']
                    elif k == 'gst_number' and new_val:
                        vg = validate_gstin(new_val)
                        vstatus, vmsg = ('pass' if vg['valid'] else 'fail'), vg['message']
                    LeadField.objects.update_or_create(
                        lead=lead,
                        field_name=k,
                        defaults={
                            'final_value': getattr(lead, k),
                            'confidence': 1.0,
                            'source': 'human',
                            'edited_by_human': True,
                            'validator_status': vstatus,
                            'validator_message': vmsg,
                        },
                    )
        if 'addresses' in edits and isinstance(edits['addresses'], list):
            lead.addresses = edits['addresses']
            diff['addresses'] = {'updated_count': len(edits['addresses'])}
        lead.save()
        if diff:
            LeadActivity.objects.create(lead=lead, actor=lead.rep_name or 'portal_rep', action='FIELDS_EDITED', diff_json=diff)
        return Response({'success': True, 'data': LeadSerializer(lead, context={'request': request}).data})


class LeadConfirmView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, lead_id):
        denied = _portal_guard(request)
        if denied:
            return denied
        lead = Lead.objects.filter(id=lead_id).first()
        if not lead:
            return Response({'success': False, 'message': 'Lead not found.'}, status=404)

        # Server-side re-validation (never trusts client blindly)
        warnings = []
        if lead.primary_phone and not validate_phone(lead.primary_phone)['valid']:
            warnings.append('Phone number failed E.164 validation.')
        if lead.primary_email:
            ve = validate_email(lead.primary_email)
            if ve['is_issuer']:
                return Response(
                    {'success': False, 'message': 'Primary email belongs to a certifying body / issuer. Please edit before confirming.'},
                    status=400,
                )
        if lead.gst_number and not validate_gstin(lead.gst_number)['valid']:
            warnings.append('GSTIN checksum is invalid.')

        lead.status = 'CONFIRMED'
        lead.confirmed_at = timezone.now()
        lead.confirmed_by = str(request.data.get('confirmed_by') or lead.rep_name or 'portal_rep')
        lead.save()

        LeadActivity.objects.create(
            lead=lead,
            actor=lead.confirmed_by,
            action='LEAD_CONFIRMED',
            diff_json={'warnings': warnings},
        )
        send_lead_confirmed_emails(lead)
        return Response({'success': True, 'data': LeadSerializer(lead, context={'request': request}).data})


class LeadReextractView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, lead_id):
        denied = _portal_guard(request)
        if denied:
            return denied
        lead = Lead.objects.filter(id=lead_id).first()
        if not lead:
            return Response({'success': False, 'message': 'Lead not found.'}, status=404)
        lead.status = 'PROCESSING'
        lead.current_stage = 'Re-extracting'
        lead.progress_pct = 10
        lead.save()
        enqueue_lead_extraction(str(lead.id))
        return Response({'success': True, 'data': {'lead_id': str(lead.id), 'status': lead.status}})


# ==================== SUPERADMIN ENDPOINTS (JWT) ====================
class AdminLeadPasscodeView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        cfg = LeadPortalConfig.get_solo()
        return Response({
            'success': True,
            'data': {
                'portal_label': cfg.portal_label,
                'passcode_configured': bool(cfg.passcode_hash),
                'passcode_hint': cfg.passcode_hint,
                'require_passcode': cfg.require_passcode,
                'updated_by': cfg.updated_by,
                'updated_at': cfg.updated_at,
            },
        })

    def post(self, request):
        cfg = LeadPortalConfig.get_solo()
        new_passcode = str(request.data.get('passcode') or '').strip()
        if 'require_passcode' in request.data:
            cfg.require_passcode = bool(request.data.get('require_passcode'))
        if 'passcode_hint' in request.data:
            cfg.passcode_hint = str(request.data.get('passcode_hint') or '').strip()[:120]
        if 'portal_label' in request.data and str(request.data.get('portal_label')).strip():
            cfg.portal_label = str(request.data.get('portal_label')).strip()[:120]
        if new_passcode:
            if len(new_passcode) < 4:
                return Response({'success': False, 'message': 'Passcode must be at least 4 characters.'}, status=400)
            cfg.set_passcode(new_passcode, actor=getattr(request.user, 'email', 'admin'))
        else:
            cfg.updated_by = getattr(request.user, 'email', 'admin')
            cfg.save()
        return Response({
            'success': True,
            'message': 'Lead portal passcode updated successfully.',
            'data': {
                'portal_label': cfg.portal_label,
                'passcode_configured': bool(cfg.passcode_hash),
                'passcode_hint': cfg.passcode_hint,
                'require_passcode': cfg.require_passcode,
                'updated_by': cfg.updated_by,
                'updated_at': cfg.updated_at,
            },
        })


class AdminLeadListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        qs = Lead.objects.all()
        q = request.query_params.get('q', '').strip()
        if q:
            qs = qs.filter(
                Q(ref_id__icontains=q)
                | Q(company_name__icontains=q)
                | Q(contact_person_name__icontains=q)
                | Q(primary_phone__icontains=q)
                | Q(primary_email__icontains=q)
                | Q(gst_number__icontains=q)
                | Q(written_notes__icontains=q)
                | Q(rep_name__icontains=q)
            )
        status_f = request.query_params.get('status', '').strip()
        if status_f and status_f != 'ALL':
            qs = qs.filter(status=status_f)
        serializer = LeadSerializer(qs[:200], many=True, context={'request': request})
        return Response({'success': True, 'data': serializer.data})


class AdminLeadDetailView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request, lead_id):
        lead = Lead.objects.filter(id=lead_id).first()
        if not lead:
            return Response({'success': False, 'message': 'Lead not found.'}, status=404)
        return Response({'success': True, 'data': LeadSerializer(lead, context={'request': request}).data})

    def patch(self, request, lead_id):
        lead = Lead.objects.filter(id=lead_id).first()
        if not lead:
            return Response({'success': False, 'message': 'Lead not found.'}, status=404)
        for field in ('status', 'assigned_to', 'internal_notes', 'company_name', 'contact_person_name', 'primary_phone', 'primary_email'):
            if field in request.data:
                setattr(lead, field, request.data[field])
        lead.save()
        LeadActivity.objects.create(
            lead=lead,
            actor=getattr(request.user, 'email', 'admin'),
            action='ADMIN_UPDATED',
            diff_json=dict(request.data),
        )
        return Response({'success': True, 'data': LeadSerializer(lead, context={'request': request}).data})

    def delete(self, request, lead_id):
        lead = Lead.objects.filter(id=lead_id).first()
        if not lead:
            return Response({'success': False, 'message': 'Lead not found.'}, status=404)
        lead.soft_delete()
        return Response({'success': True, 'message': 'Lead archived.'})


class AdminLeadAnalyticsView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        now = timezone.now()
        qs = Lead.objects.all()
        total = qs.count()
        today = qs.filter(created_at__date=now.date()).count()
        week = qs.filter(created_at__gte=now - timedelta(days=7)).count()
        needs_review = qs.filter(status='NEEDS_REVIEW').count()
        confirmed = qs.filter(status__in=['CONFIRMED', 'CONTACTED', 'QUOTED', 'WON']).count()
        avg_conf = qs.aggregate(avg=Avg('overall_confidence'))['avg'] or 0.0
        return Response({
            'success': True,
            'data': {
                'total': total,
                'today': today,
                'this_week': week,
                'needs_review': needs_review,
                'confirmed': confirmed,
                'avg_confidence': round(avg_conf, 3),
            },
        })


class AdminLeadExportCsvView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="commercial-leads.csv"'
        writer = csv.writer(response)
        writer.writerow([
            'Ref ID', 'Status', 'Confidence %', 'Company', 'Contact Person',
            'Phone', 'Email', 'GSTIN', 'Quantity', 'Grade/Spec', 'Incoterm',
            'Rep Name', 'Created At',
        ])
        for l in Lead.objects.all():
            writer.writerow([
                l.ref_id, l.status, round(l.overall_confidence * 100),
                l.company_name, l.contact_person_name, l.primary_phone,
                l.primary_email, l.gst_number, l.quantity, l.grade_spec,
                l.incoterm, l.rep_name, l.created_at.strftime('%Y-%m-%d %H:%M'),
            ])
        return response
