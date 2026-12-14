from django.db import models
from apps.core.models import BaseModel


class PageContent(BaseModel):
    """Stores editable CMS JSON & metadata for every page/section (Hero, Story, Quality, Footer, etc.)."""

    section_key = models.SlugField(max_length=120, unique=True, db_index=True)
    page_slug = models.CharField(max_length=80, default='home', db_index=True)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=300, blank=True, default='')
    content = models.JSONField(default=dict)
    version = models.PositiveIntegerField(default=1)
    is_published = models.BooleanField(default=True, db_index=True)

    class Meta:
        ordering = ['page_slug', 'section_key']

    def __str__(self):
        return f'{self.page_slug}:{self.section_key}'


class NavMenuItem(BaseModel):
    LOCATION_CHOICES = [('header', 'Header'), ('footer', 'Footer')]
    location = models.CharField(max_length=24, choices=LOCATION_CHOICES, default='header', db_index=True)
    label = models.CharField(max_length=80)
    href = models.CharField(max_length=200)
    parent = models.ForeignKey('self', on_delete=models.CASCADE, null=True, blank=True, related_name='children')
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['location', 'sort_order']


class CustomerLogoItem(BaseModel):
    slug = models.SlugField(max_length=80, unique=True)
    name = models.CharField(max_length=150)
    tagline = models.CharField(max_length=200, blank=True, default='')
    logo_url = models.CharField(max_length=500, blank=True, default='')
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order', 'name']


class Recipe(BaseModel):
    slug = models.SlugField(max_length=120, unique=True)
    title = models.CharField(max_length=200)
    dish_name = models.CharField(max_length=150)
    product_slug = models.CharField(max_length=120, db_index=True)
    product_name = models.CharField(max_length=150)
    prep_time = models.CharField(max_length=60)
    cook_time = models.CharField(max_length=60)
    servings = models.CharField(max_length=60)
    difficulty = models.CharField(max_length=40, default='Easy')
    image_key = models.CharField(max_length=120, blank=True, default='')
    ingredients = models.JSONField(default=list)
    steps = models.JSONField(default=list)
    chef_tip = models.TextField(blank=True, default='')
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order', 'title']


class TeamMember(BaseModel):
    name = models.CharField(max_length=150)
    role_title = models.CharField(max_length=180)
    department = models.CharField(max_length=100, default='Leadership')
    bio = models.TextField()
    image_key = models.CharField(max_length=120, blank=True, default='')
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order', 'name']


class InfrastructureItem(BaseModel):
    slug = models.SlugField(max_length=100, unique=True)
    title = models.CharField(max_length=180)
    description = models.TextField()
    accent = models.CharField(max_length=150, blank=True, default='')
    image_key = models.CharField(max_length=120, blank=True, default='')
    metrics = models.JSONField(default=list, blank=True)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order', 'title']


class RecognitionAward(BaseModel):
    title = models.CharField(max_length=200)
    issuer = models.CharField(max_length=200)
    year = models.CharField(max_length=20)
    category = models.CharField(max_length=100, default='Quality & Excellence')
    description = models.TextField(blank=True, default='')
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['sort_order', '-year']


class CareerJob(BaseModel):
    slug = models.SlugField(max_length=120, unique=True)
    title = models.CharField(max_length=200)
    department = models.CharField(max_length=100)
    location = models.CharField(max_length=150)
    job_type = models.CharField(max_length=60, default='Full-time')
    experience = models.CharField(max_length=80)
    summary = models.TextField()
    salary = models.CharField(max_length=120, blank=True, default='')
    responsibilities = models.JSONField(default=list)
    requirements = models.JSONField(default=list)
    what_we_offer = models.JSONField(default=list)
    skills = models.JSONField(default=list)

    class Meta:
        ordering = ['-created_at']


class BrochurePage(BaseModel):
    page_num = models.PositiveIntegerField(unique=True)
    eyebrow = models.CharField(max_length=120)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=250, blank=True, default='')
    body = models.TextField()
    highlights = models.JSONField(default=list)
    pdf_url = models.CharField(max_length=500, blank=True, default='')

    class Meta:
        ordering = ['page_num']
