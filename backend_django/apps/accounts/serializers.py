from rest_framework import serializers
from .models import LoginHistory, PermissionItem, Role, User, UserSession


class PermissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PermissionItem
        fields = ['id', 'code', 'name', 'module', 'description', 'is_active', 'created_at']


class RoleSerializer(serializers.ModelSerializer):
    permissions = PermissionSerializer(many=True, read_only=True)
    permission_ids = serializers.PrimaryKeyRelatedField(
        many=True, queryset=PermissionItem.objects.all(), write_only=True, required=False, source='permissions'
    )

    class Meta:
        model = Role
        fields = ['id', 'slug', 'name', 'description', 'permissions', 'permission_ids', 'is_active', 'created_at']


class UserSerializer(serializers.ModelSerializer):
    roles = RoleSerializer(many=True, read_only=True)
    role_ids = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Role.objects.all(), write_only=True, required=False, source='roles'
    )
    permissions = serializers.SerializerMethodField()
    password = serializers.CharField(write_only=True, required=False, min_length=8)

    class Meta:
        model = User
        fields = [
            'id', 'email', 'full_name', 'phone', 'avatar', 'job_title',
            'is_active', 'is_staff', 'is_superuser', 'is_email_verified',
            'roles', 'role_ids', 'permissions', 'notification_settings',
            'security_settings', 'last_login', 'created_at', 'password',
        ]
        read_only_fields = ['id', 'is_superuser', 'last_login', 'created_at']

    def get_permissions(self, obj):
        return obj.get_permission_codes()

    def create(self, validated_data):
        roles = validated_data.pop('roles', [])
        password = validated_data.pop('password', None)
        user = User.objects.create_user(**validated_data, password=password)
        if roles:
            user.roles.set(roles)
        return user

    def update(self, instance, validated_data):
        roles = validated_data.pop('roles', None)
        password = validated_data.pop('password', None)
        for attr, val in validated_data.items():
            setattr(instance, attr, val)
        if password:
            instance.set_password(password)
        instance.save()
        if roles is not None:
            instance.roles.set(roles)
        return instance


class RegisterSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(min_length=8, write_only=True)
    full_name = serializers.CharField(max_length=180)
    phone = serializers.CharField(max_length=32, required=False, allow_blank=True)


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)
    remember_me = serializers.BooleanField(default=False, required=False)
    device_name = serializers.CharField(max_length=180, required=False, default='Web Browser')


class UserSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserSession
        fields = ['id', 'device_name', 'ip_address', 'user_agent', 'remember_me', 'revoked_at', 'last_active_at', 'created_at']


class LoginHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = LoginHistory
        fields = ['id', 'email', 'success', 'reason', 'ip_address', 'user_agent', 'created_at']
