from rest_framework import serializers
from .models import MediaAsset, Product, ProductCategory


class ProductCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductCategory
        fields = ['id', 'slug', 'name', 'description', 'sort_order', 'is_active', 'created_at']


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = [
            'id', 'slug', 'name', 'display_title', 'category', 'category_ref',
            'channel_tags', 'tagline', 'short_description', 'overview', 'texture',
            'best_for', 'pack_sizes', 'pack_note', 'filter_css', 'ribbon_color',
            'ribbon_text', 'image_url', 'benefits', 'specifications', 'uses',
            'variants', 'related_recipes', 'faqs', 'is_featured', 'is_archived',
            'sort_order', 'is_active', 'created_at', 'updated_at',
        ]


class MediaAssetSerializer(serializers.ModelSerializer):
    file_url = serializers.SerializerMethodField()
    thumbnail_url = serializers.SerializerMethodField()

    class Meta:
        model = MediaAsset
        fields = [
            'id', 'title', 'folder', 'media_type', 'file', 'file_url',
            'thumbnail', 'thumbnail_url', 'mime_type', 'size_bytes',
            'width', 'height', 'alt_text', 'uploaded_by', 'created_at',
        ]
        read_only_fields = ['id', 'size_bytes', 'width', 'height', 'thumbnail', 'created_at']

    def get_file_url(self, obj):
        request = self.context.get('request')
        if obj.file and request:
            return request.build_absolute_uri(obj.file.url)
        return obj.file.url if obj.file else ''

    def get_thumbnail_url(self, obj):
        request = self.context.get('request')
        if obj.thumbnail and request:
            return request.build_absolute_uri(obj.thumbnail.url)
        return obj.thumbnail.url if obj.thumbnail else ''
