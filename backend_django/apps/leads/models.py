from django.contrib.auth.hashers import check_password, make_password
from django.db import models
from django.utils import timezone
from apps.core.models import BaseModel


class LeadPortalConfig(BaseModel):
    """Singleton configuration storing the SuperAdmin-managed /lead portal passcode."""

    key = models.CharField(max_length=40, unique=True, default='default')
    portal_label = models.CharField(max_length=120, default='Commercial Lead Portal')
    passcode_hash = models.CharField(max_length=256, blank=True, default='')
    passcode_hint = models.CharField(max_length=120, blank=True, default='')
    updated_by = models.CharField(max_length=255, blank=True, default='system')
    require_passcode = models.BooleanField(default=True)

    def set_passcode(self, raw_passcode: str, actor: str = 'admin'):
        self.passcode_hash = make_password(raw_passcode)
        self.updated_by = actor
        self.save(update_fields=['passcode_hash', 'updated_by', 'updated_at'])

    def verify_passcode(self, raw_passcode: str) -> bool:
        if not self.passcode_hash:
            return False
        return check_password(raw_passcode, self.passcode_hash)

    @classmethod
    def get_solo(cls):
        obj, _ = cls.objects.get_or_create(
            key='default',
            defaults={'portal_label': 'Commercial Lead Portal', 'require_passcode': True},
        )
        return obj

    def __str__(self):
        return f'{self.portal_label} (passcode set={bool(self.passcode_hash)})'


class Lead(BaseModel):
    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('PROCESSING', 'Processing'),
        ('EXTRACTED_VERIFIED', 'Extracted Verified'),
        ('NEEDS_REVIEW', 'Needs Review'),
        ('CONFIRMED', 'Confirmed'),
        ('CONTACTED', 'Contacted'),
        ('QUOTED', 'Quoted'),
        ('WON', 'Won'),
        ('LOST', 'Lost'),
        ('FAILED', 'Failed'),
    ]

    ref_id = models.CharField(max_length=32, unique=True, db_index=True, blank=True)
    status = models.CharField(max_length=28, choices=STATUS_CHOICES, default='PENDING', db_index=True)
    current_stage = models.CharField(max_length=64, default='Queued')
    progress_pct = models.PositiveIntegerField(default=0)
    overall_confidence = models.FloatField(default=0.0)
    error_message = models.TextField(blank=True, default='')

    # Submission metadata
    source_channel = models.CharField(max_length=40, default='lead_portal')
    rep_name = models.CharField(max_length=150, blank=True, default='')
    written_notes = models.TextField(blank=True, default='')
    consent_accepted = models.BooleanField(default=True)

    # Core extracted/confirmed commercial summary
    contact_person_name = models.CharField(max_length=180, blank=True, default='')
    designation = models.CharField(max_length=160, blank=True, default='')
    company_name = models.CharField(max_length=240, blank=True, default='')
    department = models.CharField(max_length=160, blank=True, default='')
    primary_phone = models.CharField(max_length=40, blank=True, default='')
    primary_email = models.CharField(max_length=255, blank=True, default='')
    website = models.CharField(max_length=300, blank=True, default='')
    gst_number = models.CharField(max_length=32, blank=True, default='')
    pan = models.CharField(max_length=20, blank=True, default='')
    cin = models.CharField(max_length=32, blank=True, default='')
    iec_code = models.CharField(max_length=32, blank=True, default='')
    drug_license_no = models.CharField(max_length=120, blank=True, default='')

    # Multi-value normalized JSON collections
    phones = models.JSONField(default=list, blank=True)
    emails = models.JSONField(default=list, blank=True)
    addresses = models.JSONField(default=list, blank=True)
    social_links = models.JSONField(default=list, blank=True)
    related_entities = models.JSONField(default=list, blank=True)  # Issuer / third-party separated from subject

    # Commercial intent
    products_of_interest = models.JSONField(default=list, blank=True)
    quantity = models.CharField(max_length=120, blank=True, default='')
    grade_spec = models.CharField(max_length=160, blank=True, default='')
    destination = models.CharField(max_length=180, blank=True, default='')
    incoterm = models.CharField(max_length=40, blank=True, default='')
    urgency = models.CharField(max_length=80, blank=True, default='')
    lead_summary = models.TextField(blank=True, default='')
    language_detected = models.CharField(max_length=60, blank=True, default='en')

    # Deduplication & human verification
    possible_duplicate_of = models.CharField(max_length=32, blank=True, default='')
    confirmed_at = models.DateTimeField(null=True, blank=True)
    confirmed_by = models.CharField(max_length=180, blank=True, default='')
    assigned_to = models.CharField(max_length=180, blank=True, default='')
    internal_notes = models.TextField(blank=True, default='')
    processing_ms = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['status', '-created_at']),
            models.Index(fields=['company_name']),
            models.Index(fields=['primary_phone']),
            models.Index(fields=['primary_email']),
        ]

    def save(self, *args, **kwargs):
        if not self.ref_id:
            year = timezone.now().year
            last = (
                Lead.all_objects.filter(ref_id__startswith=f'LD-{year}-')
                .order_by('-ref_id')
                .values_list('ref_id', flat=True)
                .first()
            )
            seq = 1
            if last:
                try:
                    seq = int(last.split('-')[-1]) + 1
                except ValueError:
                    seq = Lead.all_objects.count() + 1
            self.ref_id = f'LD-{year}-{seq:06d}'
        super().save(*args, **kwargs)

    def __str__(self):
        return f'{self.ref_id} — {self.company_name or self.contact_person_name or "Unverified Lead"}'


class LeadFile(BaseModel):
    DOC_TYPE_CHOICES = [
        ('business_card', 'Business Card'),
        ('brochure', 'Brochure'),
        ('certificate', 'Certificate'),
        ('letterhead', 'Letterhead'),
        ('invoice', 'Invoice'),
        ('flyer', 'Flyer'),
        ('qr_only', 'QR Only'),
        ('screenshot', 'Screenshot'),
        ('other', 'Other'),
    ]
    lead = models.ForeignKey(Lead, on_delete=models.CASCADE, related_name='files')
    file = models.FileField(upload_to='leads/files/%Y/%m/')
    original_name = models.CharField(max_length=255)
    mime = models.CharField(max_length=120, blank=True, default='')
    size = models.BigIntegerField(default=0)
    sha256 = models.CharField(max_length=64, db_index=True, blank=True, default='')
    doc_type = models.CharField(max_length=32, choices=DOC_TYPE_CHOICES, default='other')
    page_count = models.PositiveIntegerField(default=1)
    ocr_raw_json = models.JSONField(default=dict, blank=True)
    qr_payloads = models.JSONField(default=list, blank=True)
    preprocessing_meta = models.JSONField(default=dict, blank=True)
    excluded_as_non_lead = models.BooleanField(default=False)

    def __str__(self):
        return f'{self.original_name} ({self.doc_type})'


class LeadAudio(BaseModel):
    AUDIO_STATUS = [
        ('PENDING', 'Pending'),
        ('TRANSCRIBED', 'Transcribed'),
        ('EMPTY', 'Empty / Silent'),
        ('SKIPPED', 'Skipped'),
        ('FAILED', 'Failed'),
    ]
    lead = models.ForeignKey(Lead, on_delete=models.CASCADE, related_name='audio_notes')
    file = models.FileField(upload_to='leads/audio/%Y/%m/')
    original_name = models.CharField(max_length=255, blank=True, default='voice-note.webm')
    mime = models.CharField(max_length=120, blank=True, default='audio/webm')
    size = models.BigIntegerField(default=0)
    duration_sec = models.FloatField(default=0.0)
    language = models.CharField(max_length=32, blank=True, default='auto')
    transcript = models.TextField(blank=True, default='')
    segments_json = models.JSONField(default=list, blank=True)
    status = models.CharField(max_length=20, choices=AUDIO_STATUS, default='PENDING')

    def __str__(self):
        return f'Audio {self.original_name} ({self.duration_sec:.1f}s)'


class LeadField(BaseModel):
    ENTITY_ROLE_CHOICES = [
        ('subject', 'Subject / Lead'),
        ('issuer', 'Issuer / Certifying Body'),
        ('third_party', 'Third Party'),
    ]
    lead = models.ForeignKey(Lead, on_delete=models.CASCADE, related_name='fields')
    field_name = models.CharField(max_length=80, db_index=True)
    ai_value = models.TextField(blank=True, default='')
    final_value = models.TextField(blank=True, default='')
    confidence = models.FloatField(default=0.0)
    source = models.CharField(max_length=32, default='ocr')  # ocr|qr|voice|notes|pdf_text|human
    evidence_text = models.TextField(blank=True, default='')
    file_id = models.CharField(max_length=64, blank=True, default='')
    page = models.PositiveIntegerField(default=1)
    bbox = models.JSONField(default=list, blank=True)
    validator_status = models.CharField(max_length=24, default='pending')  # pass|warn|fail|pending
    validator_message = models.CharField(max_length=300, blank=True, default='')
    edited_by_human = models.BooleanField(default=False)
    entity_role = models.CharField(max_length=24, choices=ENTITY_ROLE_CHOICES, default='subject')

    class Meta:
        ordering = ['field_name']

    def __str__(self):
        return f'{self.lead.ref_id} · {self.field_name}={self.final_value[:40]} ({self.confidence:.2f})'


class LeadActivity(models.Model):
    lead = models.ForeignKey(Lead, on_delete=models.CASCADE, related_name='activities')
    actor = models.CharField(max_length=180, default='system')
    action = models.CharField(max_length=64, db_index=True)
    diff_json = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.lead.ref_id} · {self.action} by {self.actor}'
