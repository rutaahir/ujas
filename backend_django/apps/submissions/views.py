from rest_framework import viewsets
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny

from apps.core.email_service import send_inquiry_alert_emails
from apps.core.exceptions import api_success
from apps.core.middleware import record_audit
from apps.core.models import Notification
from apps.core.permissions import IsAdminOrStaff
from .models import (
    DistributorApplication,
    EnquirySubmission,
    JobApplication,
    NewsletterSubscriber,
)
from .serializers import (
    DistributorApplicationSerializer,
    EnquirySubmissionSerializer,
    JobApplicationSerializer,
    NewsletterSubscriberSerializer,
)


class PublicOrAdminSubmissionMixin:
    def get_permissions(self):
        if self.action == 'create':
            return [AllowAny()]
        return [IsAdminOrStaff()]


class EnquirySubmissionViewSet(PublicOrAdminSubmissionMixin, viewsets.ModelViewSet):
    queryset = EnquirySubmission.objects.all()
    serializer_class = EnquirySubmissionSerializer

    def create(self, request, *args, **kwargs):
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)
        obj = ser.save()
        Notification.objects.create(
            title=f'New {obj.enquiry_type.title()} Enquiry',
            message=f'{obj.name} ({obj.email}) enquired about {obj.product_interest or "UJAS Products"}.',
            category='enquiry',
            action_url='#/admin',
            metadata={'id': str(obj.id)},
        )
        record_audit(request, 'CREATE_ENQUIRY', 'EnquirySubmission', obj.id, f'Enquiry from {obj.email}')
        send_inquiry_alert_emails(
            category_label=f'{obj.enquiry_type.title()} Enquiry',
            name=obj.name,
            email=obj.email,
            phone=obj.phone,
            company=obj.company,
            detail=f'Product: {obj.product_interest or "General"} | Qty: {obj.quantity or "—"} | {obj.message or ""}',
        )
        return api_success(ser.data, 'Enquiry submitted successfully', 201)


class DistributorApplicationViewSet(PublicOrAdminSubmissionMixin, viewsets.ModelViewSet):
    queryset = DistributorApplication.objects.all()
    serializer_class = DistributorApplicationSerializer

    def create(self, request, *args, **kwargs):
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)
        obj = ser.save()
        Notification.objects.create(
            title='New Distributor Application',
            message=f'{obj.business_name} ({obj.city_territory}) applied for distribution.',
            category='distributor',
            action_url='#/admin',
            metadata={'id': str(obj.id)},
        )
        record_audit(request, 'CREATE_DISTRIBUTOR', 'DistributorApplication', obj.id, f'Distributor {obj.business_name}')
        send_inquiry_alert_emails(
            category_label='Distributor Application',
            name=obj.contact_person,
            email=obj.email,
            phone=obj.phone,
            company=obj.business_name,
            detail=f'City/Territory: {obj.city_territory} | {obj.message or ""}',
        )
        return api_success(ser.data, 'Distributor application received', 201)


class JobApplicationViewSet(PublicOrAdminSubmissionMixin, viewsets.ModelViewSet):
    queryset = JobApplication.objects.all()
    serializer_class = JobApplicationSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def create(self, request, *args, **kwargs):
        ser = self.get_serializer(data=request.data)
        ser.is_valid(raise_exception=True)
        obj = ser.save()
        Notification.objects.create(
            title='New Job Application',
            message=f'{obj.applicant_name} applied for {obj.job_title}.',
            category='career',
            action_url='#/admin',
            metadata={'id': str(obj.id)},
        )
        record_audit(request, 'CREATE_JOB_APP', 'JobApplication', obj.id, f'Job app from {obj.email}')
        send_inquiry_alert_emails(
            category_label=f'Job Application ({obj.job_title})',
            name=obj.applicant_name,
            email=obj.email,
            phone=obj.phone,
            company='Careers Portal',
            detail=f'Position: {obj.job_title} | {obj.cover_note or ""}',
        )
        return api_success(ser.data, 'Application submitted successfully', 201)


class NewsletterSubscriberViewSet(PublicOrAdminSubmissionMixin, viewsets.ModelViewSet):
    queryset = NewsletterSubscriber.objects.all()
    serializer_class = NewsletterSubscriberSerializer

    def create(self, request, *args, **kwargs):
        email = str(request.data.get('email', '')).lower().strip()
        obj, created = NewsletterSubscriber.objects.get_or_create(
            email=email, defaults={'source': request.data.get('source', 'footer')}
        )
        return api_success(NewsletterSubscriberSerializer(obj).data, 'Subscribed' if created else 'Already subscribed', 201 if created else 200)
