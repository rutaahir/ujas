from django.contrib import admin
from .models import Lead, LeadActivity, LeadAudio, LeadField, LeadFile, LeadPortalConfig

admin.site.register(LeadPortalConfig)
admin.site.register(Lead)
admin.site.register(LeadFile)
admin.site.register(LeadAudio)
admin.site.register(LeadField)
admin.site.register(LeadActivity)
