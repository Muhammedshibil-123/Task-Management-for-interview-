from django.test import TestCase
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.test import APIClient

from .models import CustomUser
from .serializers import DUPLICATE_EMAIL_MESSAGE, RegisterSerializer


class RegisterViewTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def test_duplicate_email_returns_friendly_validation_error(self):
        CustomUser.objects.create_user(
            username="existingmember",
            email="member@example.com",
            password="secret123",
            full_name="Existing Member",
        )

        response = self.client.post(
            "/api/users/register/",
            {
                "name": "Another Member",
                "email": "member@example.com",
                "password": "secret123",
                "confirmPassword": "secret123",
            },
            format="json",
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertEqual(
            response.data,
            {"email": [DUPLICATE_EMAIL_MESSAGE]},
        )

    def test_serializer_create_translates_duplicate_email_integrity_error(self):
        CustomUser.objects.create_user(
            username="existingmember",
            email="member@example.com",
            password="secret123",
            full_name="Existing Member",
        )
        serializer = RegisterSerializer()

        with self.assertRaises(ValidationError) as error_context:
            serializer.create(
                {
                    "full_name": "Another Member",
                    "email": "member@example.com",
                    "password": "secret123",
                },
            )

        self.assertEqual(
            error_context.exception.detail["email"][0],
            DUPLICATE_EMAIL_MESSAGE,
        )
