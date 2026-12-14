from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView

from apps.catalog.models import Product, ProductCategory
from apps.catalog.serializers import ProductCategorySerializer, ProductSerializer
from apps.core.exceptions import api_success
from apps.core.middleware import record_audit
from apps.core.models import SeoSetting, SiteSetting, ThemeSetting
from apps.core.permissions import IsAdminOrReadOnly
from .models import (
    BrochurePage,
    CareerJob,
    CustomerLogoItem,
    InfrastructureItem,
    NavMenuItem,
    PageContent,
    Recipe,
    RecognitionAward,
    TeamMember,
)
from .serializers import (
    BrochurePageSerializer,
    CareerJobSerializer,
    CustomerLogoItemSerializer,
    InfrastructureItemSerializer,
    NavMenuItemSerializer,
    PageContentSerializer,
    RecipeSerializer,
    RecognitionAwardSerializer,
    TeamMemberSerializer,
)


class PageContentViewSet(viewsets.ModelViewSet):
    queryset = PageContent.objects.all()
    serializer_class = PageContentSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'section_key'

    def perform_update(self, serializer):
        inst = self.get_object()
        obj = serializer.save(version=inst.version + 1)
        record_audit(self.request, 'UPDATE_CMS', 'PageContent', obj.id, f'Updated {obj.section_key} v{obj.version}')


class NavMenuItemViewSet(viewsets.ModelViewSet):
    queryset = NavMenuItem.objects.all()
    serializer_class = NavMenuItemSerializer
    permission_classes = [IsAdminOrReadOnly]


class CustomerLogoItemViewSet(viewsets.ModelViewSet):
    queryset = CustomerLogoItem.objects.all()
    serializer_class = CustomerLogoItemSerializer
    permission_classes = [IsAdminOrReadOnly]


class RecipeViewSet(viewsets.ModelViewSet):
    queryset = Recipe.objects.all()
    serializer_class = RecipeSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'


class TeamMemberViewSet(viewsets.ModelViewSet):
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer
    permission_classes = [IsAdminOrReadOnly]


class InfrastructureItemViewSet(viewsets.ModelViewSet):
    queryset = InfrastructureItem.objects.all()
    serializer_class = InfrastructureItemSerializer
    permission_classes = [IsAdminOrReadOnly]


class RecognitionAwardViewSet(viewsets.ModelViewSet):
    queryset = RecognitionAward.objects.all()
    serializer_class = RecognitionAwardSerializer
    permission_classes = [IsAdminOrReadOnly]


class CareerJobViewSet(viewsets.ModelViewSet):
    queryset = CareerJob.objects.all()
    serializer_class = CareerJobSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'

    def create(self, request, *args, **kwargs):
        data = request.data.copy() if hasattr(request.data, 'copy') else dict(request.data)
        slug = str(data.get('slug', '')).strip().lower()
        if slug and CareerJob.all_objects.filter(slug=slug).exists():
            import uuid
            data['slug'] = f'{slug}-{uuid.uuid4().hex[:4]}'
        ser = self.get_serializer(data=data)
        ser.is_valid(raise_exception=True)
        obj = ser.save()
        record_audit(request, 'CREATE', 'CareerJob', obj.id, f'Created job {obj.title}')
        return api_success(ser.data, 'Job created', 201)


class BrochurePageViewSet(viewsets.ModelViewSet):
    queryset = BrochurePage.objects.all()
    serializer_class = BrochurePageSerializer
    permission_classes = [IsAdminOrReadOnly]

    def create(self, request, *args, **kwargs):
        data = request.data.copy() if hasattr(request.data, 'copy') else dict(request.data)
        page_num = data.get('page_num')
        if page_num is not None and BrochurePage.all_objects.filter(page_num=page_num).exists():
            max_num = BrochurePage.all_objects.order_by('-page_num').values_list('page_num', flat=True).first() or 0
            data['page_num'] = max_num + 1
        ser = self.get_serializer(data=data)
        ser.is_valid(raise_exception=True)
        obj = ser.save()
        record_audit(request, 'CREATE', 'BrochurePage', obj.id, f'Created brochure page {obj.page_num}')
        return api_success(ser.data, 'Brochure page created', 201)


class PublicBootstrapView(APIView):
    """Single fast endpoint returning all dynamic site data (CMS, Products, Customers, Recipes, Settings, Theme, SEO)."""

    permission_classes = [AllowAny]

    def get(self, request):
        settings_map = {
            s.key: s.value for s in SiteSetting.objects.filter(is_public=True, is_active=True)
        }
        cms_map = {
            c.section_key: {'title': c.title, 'subtitle': c.subtitle, 'content': c.content, 'version': c.version}
            for c in PageContent.objects.filter(is_published=True, is_active=True)
        }
        theme = ThemeSetting.objects.filter(is_active=True).first()
        seo_list = [
            {
                'route_path': s.route_path,
                'title': s.title,
                'meta_description': s.meta_description,
                'meta_keywords': s.meta_keywords,
            }
            for s in SeoSetting.objects.filter(is_active=True)
        ]

        return api_success({
            'site_settings': settings_map,
            'theme': {
                'primary_color': theme.primary_color,
                'secondary_color': theme.secondary_color,
                'accent_color': theme.accent_color,
                'background_color': theme.background_color,
                'font_serif': theme.font_serif,
                'font_sans': theme.font_sans,
            } if theme else None,
            'seo': seo_list,
            'cms': cms_map,
            'nav_items': NavMenuItemSerializer(NavMenuItem.objects.filter(is_active=True), many=True).data,
            'categories': ProductCategorySerializer(ProductCategory.objects.filter(is_active=True), many=True).data,
            'products': ProductSerializer(Product.objects.filter(is_active=True, is_archived=False), many=True).data,
            'customers': CustomerLogoItemSerializer(CustomerLogoItem.objects.filter(is_active=True), many=True).data,
            'recipes': RecipeSerializer(Recipe.objects.filter(is_active=True), many=True).data,
            'team': TeamMemberSerializer(TeamMember.objects.filter(is_active=True), many=True).data,
            'infrastructure': InfrastructureItemSerializer(InfrastructureItem.objects.filter(is_active=True), many=True).data,
            'awards': RecognitionAwardSerializer(RecognitionAward.objects.filter(is_active=True), many=True).data,
            'jobs': CareerJobSerializer(CareerJob.objects.filter(is_active=True), many=True).data,
            'brochure_pages': BrochurePageSerializer(BrochurePage.objects.filter(is_active=True), many=True).data,
        })
