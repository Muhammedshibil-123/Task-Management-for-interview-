from rest_framework import serializers

from .models import Task


class TaskSerializer(serializers.ModelSerializer):
    dueDate = serializers.DateField(source="due_date")
    createdAt = serializers.DateTimeField(source="created_at", read_only=True)
    updatedAt = serializers.DateTimeField(source="updated_at", read_only=True)

    class Meta:
        model = Task
        fields = (
            "id",
            "title",
            "description",
            "status",
            "dueDate",
            "createdAt",
            "updatedAt",
        )
