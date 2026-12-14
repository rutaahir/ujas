from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    AdminEmailSettingsView,
    AdminTestEmailView,
    AuditLogViewSet,
    EmailTemplateViewSet,
    GlobalSearchView,
    NotificationViewSet,
    SeoSettingViewSet,
    SiteSettingViewSet,
    SystemLogViewSet,
    ThemeSettingViewSet,
)

router = DefaultRouter()
router.register(r'admin/settings', SiteSettingViewSet, basename='site-settings')
router.register(r'admin/themes', ThemeSettingViewSet, basename='theme-settings')
router.register(r'admin/seo', SeoSettingViewSet, basename='seo-settings')
router.register(r'admin/email-templates', EmailTemplateViewSet, basename='email-templates')
router.register(r'admin/notifications', NotificationViewSet, basename='notifications')
router.register(r'admin/audit-logs', AuditLogViewSet, basename='audit-logs')
router.register(r'admin/system-logs', SystemLogViewSet, basename='system-logs')

urlpatterns = [
    path('search/', GlobalSearchView.as_view(), name='global-search'),
    path('admin/settings/email/', AdminEmailSettingsView.as_view(), name='admin-email-settings'),
    path('admin/settings/email/test/', AdminTestEmailView.as_view(), name='admin-email-test'),
    path('', include(router.urls)),
]
