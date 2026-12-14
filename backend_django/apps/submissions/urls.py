from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    DistributorApplicationViewSet,
    EnquirySubmissionViewSet,
    JobApplicationViewSet,
    NewsletterSubscriberViewSet,
)

router = DefaultRouter()
router.register(r'submissions/enquiries', EnquirySubmissionViewSet, basename='enquiries')
router.register(r'submissions/distributors', DistributorApplicationViewSet, basename='distributors')
router.register(r'submissions/careers', JobApplicationViewSet, basename='job-applications')
router.register(r'submissions/newsletter', NewsletterSubscriberViewSet, basename='newsletter')

urlpatterns = [
    path('', include(router.urls)),
]
