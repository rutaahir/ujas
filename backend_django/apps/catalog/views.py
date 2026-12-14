import csv
import io
import uuid
from PIL import Image
from django.core.files.base import ContentFile
from django.db.models import Q
from django.http import HttpResponse
from rest_framework import viewsets
from rest_framework.decorators import action
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser

from apps.core.exceptions import api_error, api_success
from apps.core.middleware import record_audit
from apps.core.permissions import IsAdminOrReadOnly, IsAdminOrStaff
from .models import MediaAsset, Product, ProductCategory
from .serializers import MediaAssetSerializer, ProductCategorySerializer, ProductSerializer


class ProductCategoryViewSet(viewsets.ModelViewSet):
    queryset = ProductCategory.objects.all()
    serializer_class = ProductCategorySerializer
    permission_classes = [IsAdminOrReadOnly]


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    permission_classes = [IsAdminOrReadOnly]
    lookup_field = 'slug'

    def get_queryset(self):
        qs = Product.objects.all()
        params = self.request.query_params
        if params.get('include_archived') != 'true':
            qs = qs.filter(is_archived=False)
        category = params.get('category')
        if category and category != 'All':
            qs = qs.filter(category__iexact=category)
        q = params.get('q', '').strip()
        if q:
            qs = qs.filter(
                Q(display_title__icontains=q)
                | Q(name__icontains=q)
                | Q(short_description__icontains=q)
                | Q(best_for__icontains=q)
                | Q(texture__icontains=q)
            )
        pack = params.get('pack_size')
        if pack and pack != 'Any':
            qs = [p for p in qs if pack in (p.pack_sizes or [])]
            return qs
        sort = params.get('sort', 'featured')
        if sort == 'name-asc':
            qs = qs.order_by('display_title')
        elif sort == 'name-desc':
            qs = qs.order_by('-display_title')
        else:
            qs = qs.order_by('sort_order', 'display_title')
        return qs

    def create(self, request, *args, **kwargs):
        data = request.data.copy() if hasattr(request.data, 'copy') else dict(request.data)
        slug = (data.get('slug') or '').strip().lower()
        title = (data.get('display_title') or data.get('name') or '').strip()
        existing = None
        if slug:
            existing = Product.objects.filter(slug__iexact=slug, is_archived=False).first()
        if not existing and title:
            existing = Product.objects.filter(
                Q(display_title__iexact=title) | Q(name__iexact=title),
                is_archived=False,
            ).first()
        if existing:
            incoming_packs = data.get('pack_sizes') or []
            if isinstance(incoming_packs, list) and incoming_packs:
                merged_packs = list(existing.pack_sizes or [])
                for sz in incoming_packs:
                    if sz and sz not in merged_packs:
                        merged_packs.append(sz)
                existing.pack_sizes = merged_packs
            for field in ('pack_note', 'tagline', 'short_description', 'overview', 'texture', 'best_for', 'ribbon_text', 'image_url'):
                val = data.get(field)
                if isinstance(val, str) and val.strip():
                    setattr(existing, field, val.strip())
            if isinstance(data.get('specifications'), list) and data.get('specifications'):
                existing.specifications = data['specifications']
            existing.save()
            record_audit(request, 'UPDATE', 'Product', existing.id, f'Merged pack sizes into existing product {existing.display_title}')
            serializer = self.get_serializer(existing)
            return Response(serializer.data, status=status.HTTP_200_OK)
        return super().create(request, *args, **kwargs)

    def perform_create(self, serializer):
        obj = serializer.save()
        record_audit(self.request, 'CREATE', 'Product', obj.id, f'Created product {obj.display_title}')

    def perform_update(self, serializer):
        obj = serializer.save()
        record_audit(self.request, 'UPDATE', 'Product', obj.id, f'Updated product {obj.display_title}')

    def perform_destroy(self, instance):
        instance.soft_delete()
        record_audit(self.request, 'DELETE', 'Product', instance.id, f'Soft deleted {instance.display_title}')

    @action(detail=True, methods=['post'], permission_classes=[IsAdminOrStaff])
    def restore(self, request, slug=None):
        obj = Product.all_objects.filter(slug=slug).first()
        if not obj:
            return api_error('Product not found', 404)
        obj.restore()
        obj.is_archived = False
        obj.save(update_fields=['is_archived'])
        return api_success(ProductSerializer(obj).data, 'Product restored')

    @action(detail=True, methods=['post'], permission_classes=[IsAdminOrStaff])
    def archive(self, request, slug=None):
        obj = self.get_object()
        obj.is_archived = True
        obj.save(update_fields=['is_archived'])
        return api_success(ProductSerializer(obj).data, 'Product archived')

    @action(detail=True, methods=['post'], permission_classes=[IsAdminOrStaff])
    def duplicate(self, request, slug=None):
        src = self.get_object()
        new_slug = f'{src.slug}-copy-{uuid.uuid4().hex[:5]}'
        clone = Product.objects.create(
            slug=new_slug,
            name=f'{src.name} (Copy)',
            display_title=f'{src.display_title} (Copy)',
            category=src.category,
            category_ref=src.category_ref,
            channel_tags=src.channel_tags,
            tagline=src.tagline,
            short_description=src.short_description,
            overview=src.overview,
            texture=src.texture,
            best_for=src.best_for,
            pack_sizes=src.pack_sizes,
            pack_note=src.pack_note,
            filter_css=src.filter_css,
            ribbon_color=src.ribbon_color,
            ribbon_text=src.ribbon_text,
            benefits=src.benefits,
            specifications=src.specifications,
            uses=src.uses,
            variants=src.variants,
            related_recipes=src.related_recipes,
            faqs=src.faqs,
            sort_order=src.sort_order + 1,
        )
        return api_success(ProductSerializer(clone).data, 'Product duplicated', 201)

    @action(detail=False, methods=['post'], permission_classes=[IsAdminOrStaff], url_path='bulk-delete')
    def bulk_delete(self, request):
        slugs = request.data.get('slugs', [])
        count = 0
        for p in Product.objects.filter(slug__in=slugs):
            p.soft_delete()
            count += 1
        return api_success({'deleted': count}, f'Deleted {count} products')

    @action(detail=False, methods=['get'])
    def export(self, request):
        resp = HttpResponse(content_type='text/csv')
        resp['Content-Disposition'] = 'attachment; filename="ujas-products.csv"'
        writer = csv.writer(resp)
        writer.writerow(['Slug', 'Title', 'Category', 'Pack Sizes', 'Texture', 'Best For'])
        for p in Product.objects.all():
            writer.writerow([p.slug, p.display_title, p.category, ', '.join(p.pack_sizes), p.texture, p.best_for])
        return resp


class MediaAssetViewSet(viewsets.ModelViewSet):
    queryset = MediaAsset.objects.all()
    serializer_class = MediaAssetSerializer
    permission_classes = [IsAdminOrReadOnly]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        qs = MediaAsset.objects.all()
        folder = self.request.query_params.get('folder')
        mtype = self.request.query_params.get('media_type')
        q = self.request.query_params.get('q')
        if folder and folder != 'all':
            qs = qs.filter(folder=folder)
        if mtype and mtype != 'all':
            qs = qs.filter(media_type=mtype)
        if q:
            qs = qs.filter(Q(title__icontains=q) | Q(alt_text__icontains=q))
        return qs

    def create(self, request, *args, **kwargs):
        data = request.data.copy() if hasattr(request.data, 'copy') else dict(request.data)
        slug = (data.get('slug') or '').strip().lower()
        title = (data.get('display_title') or data.get('name') or '').strip()
        existing = None
        if slug:
            existing = Product.objects.filter(slug__iexact=slug, is_archived=False).first()
        if not existing and title:
            existing = Product.objects.filter(
                Q(display_title__iexact=title) | Q(name__iexact=title),
                is_archived=False,
            ).first()
        if existing:
            incoming_packs = data.get('pack_sizes') or []
            if isinstance(incoming_packs, list) and incoming_packs:
                merged_packs = list(existing.pack_sizes or [])
                for sz in incoming_packs:
                    if sz and sz not in merged_packs:
                        merged_packs.append(sz)
                existing.pack_sizes = merged_packs
            for field in ('pack_note', 'tagline', 'short_description', 'overview', 'texture', 'best_for', 'ribbon_text', 'image_url'):
                val = data.get(field)
                if isinstance(val, str) and val.strip():
                    setattr(existing, field, val.strip())
            if isinstance(data.get('specifications'), list) and data.get('specifications'):
                existing.specifications = data['specifications']
            existing.save()
            record_audit(request, 'UPDATE', 'Product', existing.id, f'Merged pack sizes into existing product {existing.display_title}')
            serializer = self.get_serializer(existing)
            return Response(serializer.data, status=status.HTTP_200_OK)
        return super().create(request, *args, **kwargs)

    def perform_create(self, serializer):
        file_obj = self.request.FILES.get('file')
        mime = getattr(file_obj, 'content_type', '') if file_obj else ''
        size = getattr(file_obj, 'size', 0) if file_obj else 0
        mtype = 'image' if mime.startswith('image/') else ('video' if mime.startswith('video/') else 'document')
        user_email = self.request.user.email if self.request.user.is_authenticated else 'system'
        instance = serializer.save(
            mime_type=mime,
            size_bytes=size,
            media_type=self.request.data.get('media_type', mtype),
            uploaded_by=user_email,
        )
        # Generate thumbnail if image
        if mtype == 'image' and instance.file:
            try:
                img = Image.open(instance.file)
                instance.width, instance.height = img.size
                img.thumbnail((420, 420))
                buf = io.BytesIO()
                fmt = 'PNG' if img.mode == 'RGBA' else 'JPEG'
                img.save(buf, format=fmt, quality=82, optimize=True)
                ext = 'png' if fmt == 'PNG' else 'jpg'
                instance.thumbnail.save(f'thumb_{instance.id}.{ext}', ContentFile(buf.getvalue()), save=False)
                instance.save()
            except Exception:
                pass
        record_audit(self.request, 'UPLOAD', 'MediaAsset', instance.id, f'Uploaded {instance.title}')

    def perform_destroy(self, instance):
        instance.soft_delete()
        record_audit(self.request, 'DELETE', 'MediaAsset', instance.id, f'Deleted media {instance.title}')
