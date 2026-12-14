from django.db.models import Count
from django.utils import timezone
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from apps.accounts.models import LoginHistory, User
from apps.catalog.models import MediaAsset, Product
from apps.cms.models import CareerJob, PageContent, Recipe
from apps.core.exceptions import api_success
from apps.core.models import AuditLog, Notification, SystemLog
from apps.core.permissions import IsAdminOrStaff
from apps.submissions.models import (
    DistributorApplication,
    EnquirySubmission,
    JobApplication,
)


class HealthCheckView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        return api_success({
            'status': 'healthy',
            'database': 'sqlite3',
            'framework': 'Django 5 + DRF',
            'timestamp': timezone.now().isoformat(),
        })


class AdminDashboardView(APIView):
    permission_classes = [IsAdminOrStaff]

    def get(self, request):
        enquiries_by_status = list(
            EnquirySubmission.objects.values('status').annotate(count=Count('id'))
        )
        products_by_category = list(
            Product.objects.values('category').annotate(count=Count('id'))
        )
        recent_audits = list(
            AuditLog.objects.values('id', 'actor_email', 'action', 'resource_type', 'summary', 'created_at')[:12]
        )
        unread_notifications = Notification.objects.filter(is_read=False).count()

        return api_success({
            'stats': {
                'products': Product.objects.count(),
                'recipes': Recipe.objects.count(),
                'cms_sections': PageContent.objects.count(),
                'media_assets': MediaAsset.objects.count(),
                'users': User.objects.filter(deleted_at__isnull=True).count(),
                'enquiries_total': EnquirySubmission.objects.count(),
                'enquiries_new': EnquirySubmission.objects.filter(status='new').count(),
                'distributors_total': DistributorApplication.objects.count(),
                'job_applications_total': JobApplication.objects.count(),
                'open_jobs': CareerJob.objects.count(),
                'unread_notifications': unread_notifications,
                'system_errors_24h': SystemLog.objects.filter(level='ERROR').count(),
                'recent_logins': LoginHistory.objects.filter(success=True).count(),
            },
            'charts': {
                'enquiries_by_status': enquiries_by_status,
                'products_by_category': products_by_category,
            },
            'recent_activities': recent_audits,
        })
