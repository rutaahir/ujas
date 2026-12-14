from django.db.models import Q
from rest_framework import serializers, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from apps.catalog.models import Product
from apps.cms.models import CareerJob, PageContent, Recipe
from apps.core.exceptions import api_success
from apps.core.models import (
    AuditLog,
    EmailTemplate,
    Notification,
    SeoSetting,
    SiteSetting,
    SystemLog,
    ThemeSetting,
)
from apps.core.permissions import IsAdminOrReadOnly, IsAdminOrStaff


class SiteSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSetting
        fields = '__all__'


class ThemeSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = ThemeSetting
        fields = '__all__'


class SeoSettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = SeoSetting
        fields = '__all__'


class EmailTemplateSerializer(serializers.ModelSerializer):
    class Meta:
        model = EmailTemplate
        fields = '__all__'


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = '__all__'


class AuditLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = AuditLog
        fields = '__all__'


class SystemLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = SystemLog
        fields = '__all__'


class SiteSettingViewSet(viewsets.ModelViewSet):
    queryset = SiteSetting.objects.all()
    serializer_class = SiteSettingSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'key'


class ThemeSettingViewSet(viewsets.ModelViewSet):
    queryset = ThemeSetting.objects.all()
    serializer_class = ThemeSettingSerializer
    permission_classes = [IsAdminOrReadOnly]


class SeoSettingViewSet(viewsets.ModelViewSet):
    queryset = SeoSetting.objects.all()
    serializer_class = SeoSettingSerializer
    permission_classes = [IsAdminOrReadOnly]


class EmailTemplateViewSet(viewsets.ModelViewSet):
    queryset = EmailTemplate.objects.all()
    serializer_class = EmailTemplateSerializer
    permission_classes = [IsAdminOrStaff]


class NotificationViewSet(viewsets.ModelViewSet):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    permission_classes = [IsAdminOrStaff]

    @action(detail=True, methods=['post'])
    def read(self, request, pk=None):
        notif = self.get_object()
        notif.mark_read()
        return api_success(NotificationSerializer(notif).data, 'Marked read')

    @action(detail=False, methods=['post'], url_path='mark-all-read')
    def mark_all_read(self, request):
        for n in Notification.objects.filter(is_read=False):
            n.mark_read()
        return api_success(None, 'All notifications marked read')


class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AuditLog.objects.all()
    serializer_class = AuditLogSerializer
    permission_classes = [IsAdminOrStaff]


class SystemLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = SystemLog.objects.all()
    serializer_class = SystemLogSerializer
    permission_classes = [IsAdminOrStaff]


class GlobalSearchView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        q = request.query_params.get('q', '').strip()
        if not q:
            return api_success({'products': [], 'recipes': [], 'jobs': [], 'pages': []})

        products = list(
            Product.objects.filter(
                Q(display_title__icontains=q) | Q(short_description__icontains=q) | Q(best_for__icontains=q)
            ).values('slug', 'display_title', 'category', 'tagline')[:10]
        )
        recipes = list(
            Recipe.objects.filter(Q(title__icontains=q) | Q(dish_name__icontains=q)).values(
                'slug', 'title', 'product_name'
            )[:8]
        )
        jobs = list(
            CareerJob.objects.filter(Q(title__icontains=q) | Q(department__icontains=q)).values(
                'slug', 'title', 'department', 'location'
            )[:6]
        )
        pages = list(
            PageContent.objects.filter(Q(title__icontains=q) | Q(subtitle__icontains=q)).values(
                'section_key', 'page_slug', 'title'
            )[:6]
        )
        return api_success({'products': products, 'recipes': recipes, 'jobs': jobs, 'pages': pages})


class AdminEmailSettingsView(APIView):
    """SuperAdmin GET/POST endpoint to view & update dynamic SMTP sender credentials stored in SQLite."""

    permission_classes = [IsAdminOrStaff]

    def get(self, request):
        from apps.core.email_service import get_email_config
        cfg = get_email_config()
        return api_success({
            'smtp_email': cfg['smtp_email'],
            'smtp_host': cfg['smtp_host'],
            'smtp_port': str(cfg['smtp_port']),
            'password_configured': bool(cfg['smtp_app_password']),
            'primary_email': cfg['admin_email'],
        })

    def post(self, request):
        updates = {
            'smtp_email': (str(request.data.get('smtp_email') or '').strip(), False),
            'smtp_host': (str(request.data.get('smtp_host') or 'smtp.gmail.com').strip(), False),
            'smtp_port': (str(request.data.get('smtp_port') or '587').strip(), False),
        }
        raw_pass = str(request.data.get('smtp_app_password') or '').strip()
        if raw_pass:
            updates['smtp_app_password'] = (raw_pass, False)
        primary_email = str(request.data.get('primary_email') or '').strip()
        if primary_email:
            updates['primary_email'] = (primary_email, True)

        for key, (val, is_pub) in updates.items():
            if val or key in ('smtp_host', 'smtp_port'):
                SiteSetting.objects.update_or_create(
                    key=key,
                    defaults={'value': val, 'is_public': is_pub, 'is_active': True},
                )
        return self.get(request)


class AdminTestEmailView(APIView):
    """Send a live test email using the currently saved DB SMTP credentials."""

    permission_classes = [IsAdminOrStaff]

    def post(self, request):
        from apps.core.email_service import _send_sync, _wrap_html, get_email_config
        cfg = get_email_config()
        to_email = str(request.data.get('to_email') or cfg['admin_email'] or cfg['smtp_email']).strip()
        ok, msg = _send_sync(
            [to_email],
            f'Test Notification | {cfg["company_name"]}',
            _wrap_html(
                'SMTP Notification Connected',
                f'Sender: {cfg["smtp_email"]}',
                '<p>Your dynamic database-backed email notifications are working properly.</p>',
            ),
        )
        if not ok:
            return api_success({'sent': False, 'message': msg}, msg, 400)
        return api_success({'sent': True, 'message': msg}, f'Test email sent to {to_email}.')
