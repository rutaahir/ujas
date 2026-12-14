from django.urls import path
from .views import AdminDashboardView, HealthCheckView

urlpatterns = [
    path('health/', HealthCheckView.as_view(), name='health-check'),
    path('admin/dashboard/', AdminDashboardView.as_view(), name='admin-dashboard'),
]
