from rest_framework import serializers
from .models import (
    DistributorApplication,
    EnquirySubmission,
    JobApplication,
    NewsletterSubscriber,
)


class EnquirySubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = EnquirySubmission
        fields = '__all__'


class DistributorApplicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = DistributorApplication
        fields = '__all__'


class JobApplicationSerializer(serializers.ModelSerializer):
    resume_url = serializers.SerializerMethodField()

    class Meta:
        model = JobApplication
        fields = [
            'id', 'job_slug', 'job_title', 'applicant_name', 'email', 'phone',
            'experience_years', 'current_city', 'resume', 'resume_url',
            'cover_note', 'status', 'created_at', 'updated_at',
        ]

    def get_resume_url(self, obj):
        return obj.resume.url if obj.resume else ''


class NewsletterSubscriberSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsletterSubscriber
        fields = '__all__'
