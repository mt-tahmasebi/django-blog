from django.contrib import admin
from .models import AboutDetail
from django_summernote.admin import SummernoteModelAdmin


@admin.register(AboutDetail)
class PostAdmin(SummernoteModelAdmin):
    list_display = ('title', 'updated_on')
    summernote_fields = ('content',)
