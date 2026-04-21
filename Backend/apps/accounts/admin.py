from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import CustomUser


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        (
            "Profile",
            {
                "fields": ("full_name", "role", "status"),
            },
        ),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        (
            "Profile",
            {
                "fields": ("email", "full_name", "role", "status"),
            },
        ),
    )
    list_display = ("email", "username", "full_name", "role", "status", "is_staff")
    search_fields = ("email", "username", "full_name")
    ordering = ("email",)
