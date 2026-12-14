from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    ChangePasswordView,
    ForgotPasswordView,
    LoginView,
    LogoutAllDevicesView,
    LogoutView,
    MeProfileView,
    MyLoginHistoryView,
    MySessionsView,
    PermissionViewSet,
    RegisterView,
    ResetPasswordView,
    RoleViewSet,
    UserAdminViewSet,
    VerifyEmailView,
)

router = DefaultRouter()
router.register(r'users', UserAdminViewSet, basename='admin-users')
router.register(r'roles', RoleViewSet, basename='admin-roles')
router.register(r'permissions', PermissionViewSet, basename='admin-permissions')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='auth-register'),
    path('auth/login/', LoginView.as_view(), name='auth-login'),
    path('auth/refresh/', TokenRefreshView.as_view(), name='auth-refresh'),
    path('auth/logout/', LogoutView.as_view(), name='auth-logout'),
    path('auth/logout-all/', LogoutAllDevicesView.as_view(), name='auth-logout-all'),
    path('auth/me/', MeProfileView.as_view(), name='auth-me'),
    path('auth/change-password/', ChangePasswordView.as_view(), name='auth-change-password'),
    path('auth/forgot-password/', ForgotPasswordView.as_view(), name='auth-forgot-password'),
    path('auth/reset-password/', ResetPasswordView.as_view(), name='auth-reset-password'),
    path('auth/verify-email/', VerifyEmailView.as_view(), name='auth-verify-email'),
    path('auth/sessions/', MySessionsView.as_view(), name='auth-sessions'),
    path('auth/sessions/<uuid:session_id>/', MySessionsView.as_view(), name='auth-session-revoke'),
    path('auth/login-history/', MyLoginHistoryView.as_view(), name='auth-login-history'),
    path('', include(router.urls)),
]
