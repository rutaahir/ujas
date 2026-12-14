import uuid
from django.conf import settings
from django.db import models
from django.utils import timezone


class ActiveManager(models.Manager):
    def get_queryset(self):
        return super().get_queryset().filter(deleted_at__isnull=True)


class BaseModel(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)
    deleted_at = models.DateTimeField(null=True, blank=True, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)

    objects = ActiveManager()
    all_objects = models.Manager()

    class Meta:
        abstract = True
        ordering = ['-created_at']

    def soft_delete(self):
        self.deleted_at = timezone.now()
        self.is_active = False
        self.save(update_fields=['deleted_at', 'is_active', 'updated_at'])

    def restore(self):
        self.deleted_at = None
        self.is_active = True
        self.save(update_fields=['deleted_at', 'is_active', 'updated_at'])


class AuditLog(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='audit_logs',
    )
    actor_email = models.CharField(max_length=255, blank=True, default='system')
    action = models.CharField(max_length=64, db_index=True)
    resource_type = models.CharField(max_length=100, db_index=True)
    resource_id = models.CharField(max_length=128, blank=True, default='')
    summary = models.CharField(max_length=500, blank=True, default='')
    changes = models.JSONField(default=dict, blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.CharField(max_length=512, blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['resource_type', 'action']),
            models.Index(fields=['-created_at']),
        ]

    def __str__(self):
        return f'{self.action} {self.resource_type} ({self.resource_id})'


class SystemLog(models.Model):
    LEVEL_CHOICES = [
        ('INFO', 'Info'),
        ('WARNING', 'Warning'),
        ('ERROR', 'Error'),
    ]
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    level = models.CharField(max_length=16, choices=LEVEL_CHOICES, default='INFO', db_index=True)
    module = models.CharField(max_length=100, default='api')
    method = models.CharField(max_length=12, blank=True, default='')
    path = models.CharField(max_length=500, blank=True, default='')
    status_code = models.IntegerField(null=True, blank=True)
    duration_ms = models.FloatField(null=True, blank=True)
    message = models.TextField(blank=True, default='')
    metadata = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)

    class Meta:
        ordering = ['-created_at']


class SiteSetting(BaseModel):
    key = models.CharField(max_length=120, unique=True, db_index=True)
    category = models.CharField(max_length=64, default='general', db_index=True)
    value = models.JSONField(default=dict)
    description = models.CharField(max_length=300, blank=True, default='')
    is_public = models.BooleanField(default=True, db_index=True)

    def __str__(self):
        return self.key


class ThemeSetting(BaseModel):
    key = models.CharField(max_length=64, unique=True, default='default')
    primary_color = models.CharField(max_length=32, default='#4A0E1A')
    secondary_color = models.CharField(max_length=32, default='#8B1E2D')
    accent_color = models.CharField(max_length=32, default='#C9A24B')
    background_color = models.CharField(max_length=32, default='#FBF5E8')
    font_serif = models.CharField(max_length=120, default='Cormorant Garamond')
    font_sans = models.CharField(max_length=120, default='Poppins')
    config = models.JSONField(default=dict, blank=True)

    def __str__(self):
        return f'Theme: {self.key}'


class SeoSetting(BaseModel):
    route_path = models.CharField(max_length=200, unique=True, db_index=True)
    title = models.CharField(max_length=200)
    meta_description = models.TextField(blank=True, default='')
    meta_keywords = models.CharField(max_length=500, blank=True, default='')
    og_image = models.CharField(max_length=500, blank=True, default='')
    canonical_url = models.CharField(max_length=500, blank=True, default='')
    robots = models.CharField(max_length=64, default='index, follow')

    def __str__(self):
        return self.route_path


class EmailTemplate(BaseModel):
    slug = models.SlugField(max_length=100, unique=True)
    name = models.CharField(max_length=150)
    subject = models.CharField(max_length=255)
    html_body = models.TextField()
    text_body = models.TextField(blank=True, default='')
    variables = models.JSONField(default=list, blank=True)

    def __str__(self):
        return self.name


class Notification(BaseModel):
    CATEGORY_CHOICES = [
        ('enquiry', 'Enquiry'),
        ('distributor', 'Distributor'),
        ('career', 'Career'),
        ('security', 'Security'),
        ('system', 'System'),
    ]
    recipient = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True,
        blank=True,
        related_name='notifications',
    )
    title = models.CharField(max_length=200)
    message = models.TextField()
    category = models.CharField(max_length=32, choices=CATEGORY_CHOICES, default='system', db_index=True)
    is_read = models.BooleanField(default=False, db_index=True)
    read_at = models.DateTimeField(null=True, blank=True)
    action_url = models.CharField(max_length=300, blank=True, default='')
    metadata = models.JSONField(default=dict, blank=True)

    def mark_read(self):
        if not self.is_read:
            self.is_read = True
            self.read_at = timezone.now()
            self.save(update_fields=['is_read', 'read_at', 'updated_at'])
