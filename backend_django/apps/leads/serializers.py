from rest_framework import serializers
from .models import Lead, LeadActivity, LeadAudio, LeadField, LeadFile


class LeadFileSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()

    class Meta:
        model = LeadFile
        fields = [
            'id', 'original_name', 'mime', 'size', 'sha256', 'doc_type',
            'page_count', 'qr_payloads', 'preprocessing_meta',
            'excluded_as_non_lead', 'url', 'created_at',
        ]

    def get_url(self, obj):
        request = self.context.get('request')
        if obj.file and hasattr(obj.file, 'url'):
            return request.build_absolute_uri(obj.file.url) if request else obj.file.url
        return ''


class LeadAudioSerializer(serializers.ModelSerializer):
    url = serializers.SerializerMethodField()

    class Meta:
        model = LeadAudio
        fields = ['id', 'original_name', 'mime', 'size', 'duration_sec', 'language', 'transcript', 'status', 'url', 'created_at']

    def get_url(self, obj):
        request = self.context.get('request')
        if obj.file and hasattr(obj.file, 'url'):
            return request.build_absolute_uri(obj.file.url) if request else obj.file.url
        return ''


class LeadFieldSerializer(serializers.ModelSerializer):
    class Meta:
        model = LeadField
        fields = [
            'id', 'field_name', 'ai_value', 'final_value', 'confidence', 'source',
            'evidence_text', 'file_id', 'page', 'bbox', 'validator_status',
            'validator_message', 'edited_by_human', 'entity_role',
        ]


class LeadActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = LeadActivity
        fields = ['id', 'actor', 'action', 'diff_json', 'created_at']


class LeadSerializer(serializers.ModelSerializer):
    files = LeadFileSerializer(many=True, read_only=True)
    audio_notes = LeadAudioSerializer(many=True, read_only=True)
    fields = LeadFieldSerializer(many=True, read_only=True)
    activities = LeadActivitySerializer(many=True, read_only=True)

    class Meta:
        model = Lead
        fields = [
            'id', 'ref_id', 'status', 'current_stage', 'progress_pct', 'overall_confidence',
            'error_message', 'source_channel', 'rep_name', 'written_notes', 'consent_accepted',
            'contact_person_name', 'designation', 'company_name', 'department',
            'primary_phone', 'primary_email', 'website', 'gst_number', 'pan', 'cin',
            'iec_code', 'drug_license_no', 'phones', 'emails', 'addresses', 'social_links',
            'related_entities', 'products_of_interest', 'quantity', 'grade_spec',
            'destination', 'incoterm', 'urgency', 'lead_summary', 'language_detected',
            'possible_duplicate_of', 'confirmed_at', 'confirmed_by', 'assigned_to',
            'internal_notes', 'processing_ms', 'files', 'audio_notes', 'fields',
            'activities', 'created_at', 'updated_at',
        ]
