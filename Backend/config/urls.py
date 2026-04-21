from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/users/", include("apps.accounts.urls")),
    path("api/tasks/", include("apps.tasks.urls")),
]
