from django.urls import path
from .views import (
    AdminLeadAnalyticsView,
    AdminLeadDetailView,
    AdminLeadExportCsvView,
    AdminLeadListView,
    AdminLeadPasscodeView,
    LeadConfirmView,
    LeadDetailView,
    LeadFieldsPatchView,
    LeadPortalAuthStatusView,
    LeadPortalVerifyView,
    LeadReextractView,
    LeadStatusView,
    LeadUploadView,
)

urlpatterns = [
    # Portal Passcode Session (/lead)
    path('leads/auth/status/', LeadPortalAuthStatusView.as_view(), name='lead-auth-status'),
    path('leads/auth/verify/', LeadPortalVerifyView.as_view(), name='lead-auth-verify'),

    # Lead Intake Pipeline
    path('leads/upload/', LeadUploadView.as_view(), name='lead-upload'),
    path('leads/<uuid:lead_id>/status/', LeadStatusView.as_view(), name='lead-status'),
    path('leads/<uuid:lead_id>/', LeadDetailView.as_view(), name='lead-detail'),
    path('leads/<uuid:lead_id>/fields/', LeadFieldsPatchView.as_view(), name='lead-fields'),
    path('leads/<uuid:lead_id>/confirm/', LeadConfirmView.as_view(), name='lead-confirm'),
    path('leads/<uuid:lead_id>/reextract/', LeadReextractView.as_view(), name='lead-reextract'),

    # SuperAdmin Management & Passcode Control
    path('admin/leads/passcode/', AdminLeadPasscodeView.as_view(), name='admin-lead-passcode'),
    path('admin/leads/analytics/', AdminLeadAnalyticsView.as_view(), name='admin-lead-analytics'),
    path('admin/leads/export/', AdminLeadExportCsvView.as_view(), name='admin-lead-export'),
    path('admin/leads/', AdminLeadListView.as_view(), name='admin-lead-list'),
    path('admin/leads/<uuid:lead_id>/', AdminLeadDetailView.as_view(), name='admin-lead-detail'),
]
