from django.contrib import admin

from .models import Task


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ("title", "owner", "status", "due_date", "updated_at")
    list_filter = ("status", "due_date")
    search_fields = ("title", "description", "owner__email", "owner__full_name")
