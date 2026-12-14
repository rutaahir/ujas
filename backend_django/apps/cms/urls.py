from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import (
    BrochurePageViewSet,
    CareerJobViewSet,
    CustomerLogoItemViewSet,
    InfrastructureItemViewSet,
    NavMenuItemViewSet,
    PageContentViewSet,
    PublicBootstrapView,
    RecipeViewSet,
    RecognitionAwardViewSet,
    TeamMemberViewSet,
)

router = DefaultRouter()
router.register(r'cms/sections', PageContentViewSet, basename='cms-sections')
router.register(r'cms/nav', NavMenuItemViewSet, basename='cms-nav')
router.register(r'cms/customers', CustomerLogoItemViewSet, basename='cms-customers')
router.register(r'cms/recipes', RecipeViewSet, basename='cms-recipes')
router.register(r'cms/team', TeamMemberViewSet, basename='cms-team')
router.register(r'cms/infrastructure', InfrastructureItemViewSet, basename='cms-infrastructure')
router.register(r'cms/awards', RecognitionAwardViewSet, basename='cms-awards')
router.register(r'cms/jobs', CareerJobViewSet, basename='cms-jobs')
router.register(r'cms/brochure', BrochurePageViewSet, basename='cms-brochure')

urlpatterns = [
    path('public/bootstrap/', PublicBootstrapView.as_view(), name='public-bootstrap'),
    path('', include(router.urls)),
]
