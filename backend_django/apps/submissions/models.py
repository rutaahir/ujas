from django.db import models
from apps.core.models import BaseModel


class EnquirySubmission(BaseModel):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('in_review', 'In Review'),
        ('quoted', 'Quoted'),
        ('closed', 'Closed'),
    ]
    enquiry_type = models.CharField(max_length=64, default='general', db_index=True)
    name = models.CharField(max_length=180)
    company = models.CharField(max_length=200, blank=True, default='')
    email = models.EmailField()
    phone = models.CharField(max_length=40)
    product_interest = models.CharField(max_length=200, blank=True, default='')
    pack_size = models.CharField(max_length=80, blank=True, default='')
    quantity = models.CharField(max_length=120, blank=True, default='')
    country_city = models.CharField(max_length=150, blank=True, default='')
    message = models.TextField(blank=True, default='')
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default='new', db_index=True)
    admin_notes = models.TextField(blank=True, default='')

    class Meta:
        ordering = ['-created_at']


class DistributorApplication(BaseModel):
    STATUS_CHOICES = [
        ('new', 'New'),
        ('evaluating', 'Evaluating'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]
    business_name = models.CharField(max_length=200)
    contact_person = models.CharField(max_length=180)
    email = models.EmailField()
    phone = models.CharField(max_length=40)
    city_territory = models.CharField(max_length=180)
    business_type = models.CharField(max_length=120, default='Distributor')
    monthly_volume = models.CharField(max_length=120, blank=True, default='')
    message = models.TextField(blank=True, default='')
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default='new', db_index=True)
    admin_notes = models.TextField(blank=True, default='')

    class Meta:
        ordering = ['-created_at']


class JobApplication(BaseModel):
    STATUS_CHOICES = [
        ('applied', 'Applied'),
        ('shortlisted', 'Shortlisted'),
        ('interview', 'Interview'),
        ('hired', 'Hired'),
        ('rejected', 'Rejected'),
    ]
    job_slug = models.CharField(max_length=120, blank=True, default='general', db_index=True)
    job_title = models.CharField(max_length=200, default='General Application')
    applicant_name = models.CharField(max_length=180)
    email = models.EmailField()
    phone = models.CharField(max_length=40)
    experience_years = models.CharField(max_length=60, blank=True, default='')
    current_city = models.CharField(max_length=120, blank=True, default='')
    resume = models.FileField(upload_to='resumes/%Y/%m/', null=True, blank=True)
    cover_note = models.TextField(blank=True, default='')
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default='applied', db_index=True)

    class Meta:
        ordering = ['-created_at']


class NewsletterSubscriber(BaseModel):
    email = models.EmailField(unique=True)
    source = models.CharField(max_length=80, default='footer')

    class Meta:
        ordering = ['-created_at']
