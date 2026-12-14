import random
from datetime import timedelta
from django.utils import timezone
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.views import APIView
from rest_framework_simplejwt.token_blacklist.models import BlacklistedToken, OutstandingToken
from rest_framework_simplejwt.tokens import RefreshToken

from apps.core.exceptions import api_error, api_success
from apps.core.middleware import get_client_ip, record_audit
from apps.core.permissions import IsAdminOrStaff
from .models import LoginHistory, OtpToken, PermissionItem, Role, User, UserSession
from .serializers import (
    LoginHistorySerializer,
    LoginSerializer,
    PermissionSerializer,
    RegisterSerializer,
    RoleSerializer,
    UserSerializer,
    UserSessionSerializer,
)


def _issue_tokens(user, request, remember_me=False, device_name='Web Browser'):
    refresh = RefreshToken.for_user(user)
    if remember_me:
        refresh.set_exp(lifetime=timedelta(days=30))
    jti = str(refresh['jti'])
    UserSession.objects.create(
        user=user,
        jti=jti,
        device_name=device_name,
        ip_address=get_client_ip(request),
        user_agent=request.META.get('HTTP_USER_AGENT', '')[:500],
        remember_me=remember_me,
    )
    return {
        'access': str(refresh.access_token),
        'refresh': str(refresh),
        'user': UserSerializer(user).data,
    }


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        ser = RegisterSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        email = ser.validated_data['email'].lower()
        if User.objects.filter(email=email).exists():
            return api_error('An account with this email already exists.', status.HTTP_400_BAD_REQUEST)
        user = User.objects.create_user(
            email=email,
            password=ser.validated_data['password'],
            full_name=ser.validated_data['full_name'],
            phone=ser.validated_data.get('phone', ''),
        )
        viewer_role = Role.objects.filter(slug='viewer').first()
        if viewer_role:
            user.roles.add(viewer_role)
        otp = f'{random.randint(100000, 999999)}'
        OtpToken.objects.create(
            user=user,
            purpose='email_verify',
            code=otp,
            expires_at=timezone.now() + timedelta(minutes=30),
        )
        record_audit(request, 'REGISTER', 'User', user.id, f'Registered {email}')
        tokens = _issue_tokens(user, request)
        return api_success({**tokens, 'verification_otp_preview': otp}, 'Registered successfully', 201)


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        ser = LoginSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        email = ser.validated_data['email'].lower()
        password = ser.validated_data['password']
        ip = get_client_ip(request)
        ua = request.META.get('HTTP_USER_AGENT', '')[:500]

        user = User.objects.filter(email=email, deleted_at__isnull=True).first()
        if not user:
            LoginHistory.objects.create(email=email, success=False, reason='Account not found', ip_address=ip, user_agent=ua)
            return api_error('Invalid email or password.', status.HTTP_401_UNAUTHORIZED)

        if user.is_locked():
            LoginHistory.objects.create(user=user, email=email, success=False, reason='Account locked', ip_address=ip, user_agent=ua)
            return api_error('Account temporarily locked due to multiple failed attempts.', status.HTTP_423_LOCKED)

        if not user.is_active:
            return api_error('Account is disabled.', status.HTTP_403_FORBIDDEN)

        if not user.check_password(password):
            user.register_failed_login()
            LoginHistory.objects.create(user=user, email=email, success=False, reason='Wrong password', ip_address=ip, user_agent=ua)
            return api_error('Invalid email or password.', status.HTTP_401_UNAUTHORIZED)

        user.reset_failed_logins(ip=ip)
        user.last_login = timezone.now()
        user.save(update_fields=['last_login'])
        LoginHistory.objects.create(user=user, email=email, success=True, reason='Login OK', ip_address=ip, user_agent=ua)
        record_audit(request, 'LOGIN', 'User', user.id, f'User {email} logged in')
        payload = _issue_tokens(
            user,
            request,
            remember_me=ser.validated_data.get('remember_me', False),
            device_name=ser.validated_data.get('device_name', 'Web Browser'),
        )
        return api_success(payload, 'Login successful')


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_token = request.data.get('refresh')
        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                jti = str(token['jti'])
                token.blacklist()
                UserSession.objects.filter(user=request.user, jti=jti).update(revoked_at=timezone.now(), is_active=False)
            except Exception:
                pass
        record_audit(request, 'LOGOUT', 'User', request.user.id, f'{request.user.email} logged out')
        return api_success(None, 'Logged out')


class LogoutAllDevicesView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        tokens = OutstandingToken.objects.filter(user=request.user)
        for t in tokens:
            BlacklistedToken.objects.get_or_create(token=t)
        UserSession.objects.filter(user=request.user, revoked_at__isnull=True).update(
            revoked_at=timezone.now(), is_active=False
        )
        record_audit(request, 'LOGOUT_ALL', 'User', request.user.id, 'Logged out all devices')
        return api_success(None, 'Logged out from all devices')


class MeProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return api_success(UserSerializer(request.user).data)

    def patch(self, request):
        allowed = {'full_name', 'phone', 'job_title', 'avatar', 'notification_settings', 'security_settings'}
        data = {k: v for k, v in request.data.items() if k in allowed}
        ser = UserSerializer(request.user, data=data, partial=True)
        ser.is_valid(raise_exception=True)
        ser.save()
        record_audit(request, 'UPDATE_PROFILE', 'User', request.user.id, 'Updated own profile')
        return api_success(ser.data, 'Profile updated')


class ChangePasswordView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        current = request.data.get('current_password', '')
        new_pw = request.data.get('new_password', '')
        if not request.user.check_password(current):
            return api_error('Current password is incorrect.', 400)
        if len(new_pw) < 8:
            return api_error('New password must be at least 8 characters.', 400)
        request.user.set_password(new_pw)
        request.user.save()
        record_audit(request, 'CHANGE_PASSWORD', 'User', request.user.id, 'Changed password')
        return api_success(None, 'Password updated successfully')


class ForgotPasswordView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = str(request.data.get('email', '')).lower().strip()
        user = User.objects.filter(email=email).first()
        if not user:
            return api_success(None, 'If that email exists, an OTP has been sent.')
        code = f'{random.randint(100000, 999999)}'
        OtpToken.objects.create(
            user=user,
            purpose='password_reset',
            code=code,
            expires_at=timezone.now() + timedelta(minutes=20),
        )
        return api_success({'otp_preview': code}, 'Password reset OTP generated')


class ResetPasswordView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = str(request.data.get('email', '')).lower().strip()
        code = str(request.data.get('otp', '')).strip()
        new_pw = str(request.data.get('new_password', ''))
        user = User.objects.filter(email=email).first()
        if not user:
            return api_error('Invalid reset request.', 400)
        token = OtpToken.objects.filter(
            user=user, purpose='password_reset', code=code, used_at__isnull=True, expires_at__gt=timezone.now()
        ).first()
        if not token:
            return api_error('Invalid or expired OTP.', 400)
        if len(new_pw) < 8:
            return api_error('Password must be at least 8 characters.', 400)
        user.set_password(new_pw)
        user.locked_until = None
        user.failed_login_attempts = 0
        user.save()
        token.used_at = timezone.now()
        token.save(update_fields=['used_at'])
        record_audit(request, 'RESET_PASSWORD', 'User', user.id, 'Reset password via OTP')
        return api_success(None, 'Password reset successful')


class VerifyEmailView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        code = str(request.data.get('otp', '')).strip()
        token = OtpToken.objects.filter(
            user=request.user, purpose='email_verify', code=code, used_at__isnull=True, expires_at__gt=timezone.now()
        ).first()
        if not token:
            return api_error('Invalid or expired verification OTP.', 400)
        request.user.is_email_verified = True
        request.user.save(update_fields=['is_email_verified'])
        token.used_at = timezone.now()
        token.save(update_fields=['used_at'])
        return api_success(None, 'Email verified')


class MySessionsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        qs = UserSession.objects.filter(user=request.user)
        return api_success(UserSessionSerializer(qs, many=True).data)

    def delete(self, request, session_id=None):
        qs = UserSession.objects.filter(user=request.user, id=session_id)
        qs.update(revoked_at=timezone.now(), is_active=False)
        return api_success(None, 'Session revoked')


class MyLoginHistoryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        qs = LoginHistory.objects.filter(user=request.user)[:50]
        return api_success(LoginHistorySerializer(qs, many=True).data)


class UserAdminViewSet(viewsets.ModelViewSet):
    queryset = User.objects.filter(deleted_at__isnull=True).order_by('-created_at')
    serializer_class = UserSerializer
    permission_classes = [IsAdminOrStaff]

    def perform_create(self, serializer):
        u = serializer.save()
        record_audit(self.request, 'CREATE', 'User', u.id, f'Created user {u.email}')

    def perform_update(self, serializer):
        u = serializer.save()
        record_audit(self.request, 'UPDATE', 'User', u.id, f'Updated user {u.email}')

    def perform_destroy(self, instance):
        instance.deleted_at = timezone.now()
        instance.is_active = False
        instance.save(update_fields=['deleted_at', 'is_active'])
        record_audit(self.request, 'DELETE', 'User', instance.id, f'Soft deleted user {instance.email}')

    @action(detail=True, methods=['post'])
    def restore(self, request, pk=None):
        u = User.objects.filter(pk=pk).first()
        if not u:
            return api_error('User not found', 404)
        u.deleted_at = None
        u.is_active = True
        u.save(update_fields=['deleted_at', 'is_active'])
        return api_success(UserSerializer(u).data, 'User restored')


class RoleViewSet(viewsets.ModelViewSet):
    queryset = Role.objects.all()
    serializer_class = RoleSerializer
    permission_classes = [IsAdminOrStaff]


class PermissionViewSet(viewsets.ModelViewSet):
    queryset = PermissionItem.objects.all()
    serializer_class = PermissionSerializer
    permission_classes = [IsAdminOrStaff]
