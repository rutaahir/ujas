from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .views import MediaAssetViewSet, ProductCategoryViewSet, ProductViewSet

router = DefaultRouter()
router.register(r'products', ProductViewSet, basename='products')
router.register(r'categories', ProductCategoryViewSet, basename='product-categories')
router.register(r'media', MediaAssetViewSet, basename='media-library')

urlpatterns = [
    path('', include(router.urls)),
]
