from rest_framework import serializers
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


class PageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageContent
        fields = '__all__'


class NavMenuItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = NavMenuItem
        fields = '__all__'


class CustomerLogoItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = CustomerLogoItem
        fields = '__all__'


class RecipeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Recipe
        fields = '__all__'


class TeamMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = TeamMember
        fields = '__all__'


class InfrastructureItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = InfrastructureItem
        fields = '__all__'


class RecognitionAwardSerializer(serializers.ModelSerializer):
    class Meta:
        model = RecognitionAward
        fields = '__all__'


class CareerJobSerializer(serializers.ModelSerializer):
    class Meta:
        model = CareerJob
        fields = '__all__'


class BrochurePageSerializer(serializers.ModelSerializer):
    class Meta:
        model = BrochurePage
        fields = '__all__'
