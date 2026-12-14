from django.db import models
from apps.core.models import BaseModel


class ProductCategory(BaseModel):
    slug = models.SlugField(max_length=100, unique=True)
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True, default='')
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order', 'name']

    def __str__(self):
        return self.name


class Product(BaseModel):
    slug = models.SlugField(max_length=120, unique=True, db_index=True)
    name = models.CharField(max_length=150)
    display_title = models.CharField(max_length=180)
    category = models.CharField(max_length=100, db_index=True)
    category_ref = models.ForeignKey(
        ProductCategory, on_delete=models.SET_NULL, null=True, blank=True, related_name='products'
    )
    channel_tags = models.JSONField(default=list)
    tagline = models.CharField(max_length=300)
    short_description = models.TextField()
    overview = models.TextField()
    texture = models.CharField(max_length=200)
    best_for = models.CharField(max_length=300)
    pack_sizes = models.JSONField(default=list)
    pack_note = models.CharField(max_length=300, blank=True, default='')
    filter_css = models.CharField(max_length=200, blank=True, default='')
    ribbon_color = models.CharField(max_length=32, default='#8B1E2D')
    ribbon_text = models.CharField(max_length=100, default='')
    image_url = models.CharField(max_length=500, blank=True, default='')
    benefits = models.JSONField(default=list)
    specifications = models.JSONField(default=list)
    uses = models.JSONField(default=list)
    variants = models.JSONField(default=list, blank=True)
    related_recipes = models.JSONField(default=list, blank=True)
    faqs = models.JSONField(default=list, blank=True)
    is_featured = models.BooleanField(default=True, db_index=True)
    is_archived = models.BooleanField(default=False, db_index=True)
    sort_order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        ordering = ['sort_order', 'display_title']

    def __str__(self):
        return self.display_title


class MediaAsset(BaseModel):
    MEDIA_TYPE_CHOICES = [
        ('image', 'Image'),
        ('video', 'Video'),
        ('document', 'Document'),
        ('other', 'Other'),
    ]
    title = models.CharField(max_length=200)
    folder = models.CharField(max_length=120, default='general', db_index=True)
    media_type = models.CharField(max_length=24, choices=MEDIA_TYPE_CHOICES, default='image', db_index=True)
    file = models.FileField(upload_to='uploads/%Y/%m/')
    thumbnail = models.ImageField(upload_to='thumbnails/%Y/%m/', null=True, blank=True)
    mime_type = models.CharField(max_length=120, blank=True, default='')
    size_bytes = models.BigIntegerField(default=0)
    width = models.IntegerField(null=True, blank=True)
    height = models.IntegerField(null=True, blank=True)
    alt_text = models.CharField(max_length=300, blank=True, default='')
    uploaded_by = models.CharField(max_length=255, blank=True, default='admin')

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title
