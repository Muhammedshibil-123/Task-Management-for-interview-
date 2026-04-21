from django.contrib.auth import authenticate, get_user_model
from django.db import IntegrityError
from django.db import transaction
from django.utils.text import slugify
from rest_framework import serializers
from rest_framework.exceptions import AuthenticationFailed
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

User = get_user_model()

DUPLICATE_EMAIL_MESSAGE = "An account with this email already exists."
GENERIC_REGISTER_ERROR_MESSAGE = "Couldn't create your account. Please try again."


def generate_unique_username(seed_value: str) -> str:
    base_username = slugify(seed_value).replace("-", "") or "member"
    candidate = base_username[:24]
    counter = 1

    while User.objects.filter(username=candidate).exists():
        suffix = str(counter)
        candidate = f"{base_username[: max(1, 24 - len(suffix))]}{suffix}"
        counter += 1

    return candidate


class UserSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="full_name")
    isActive = serializers.BooleanField(source="is_active")

    class Meta:
        model = User
        fields = ("id", "name", "email", "username", "role", "status", "isActive")


class RegisterSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source="full_name", max_length=120)
    email = serializers.EmailField(validators=[])
    password = serializers.CharField(write_only=True, min_length=6)
    confirmPassword = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ("name", "email", "password", "confirmPassword")

    def validate_email(self, value: str) -> str:
        normalized_email = value.strip().lower()

        if User.objects.filter(email__iexact=normalized_email).exists():
            raise serializers.ValidationError(DUPLICATE_EMAIL_MESSAGE)

        return normalized_email

    def validate(self, attrs):
        password = attrs.get("password")
        confirm_password = attrs.pop("confirmPassword", "")

        if password != confirm_password:
            raise serializers.ValidationError(
                {"confirmPassword": "Passwords do not match."},
            )

        return attrs

    def create(self, validated_data):
        full_name = validated_data.pop("full_name")
        email = validated_data.pop("email")
        password = validated_data.pop("password")
        username_seed = full_name or email.split("@")[0]

        for _ in range(5):
            user = User(
                email=email,
                full_name=full_name,
                username=generate_unique_username(username_seed),
                role=User.Role.MEMBER,
                status=User.Status.ACTIVE,
                is_active=True,
            )
            user.set_password(password)

            try:
                with transaction.atomic():
                    user.save()
                return user
            except IntegrityError as exc:
                if User.objects.filter(email__iexact=email).exists():
                    raise serializers.ValidationError(
                        {"email": DUPLICATE_EMAIL_MESSAGE},
                    ) from exc

        raise serializers.ValidationError(
            {"non_field_errors": [GENERIC_REGISTER_ERROR_MESSAGE]},
        )


class CustomTokenJwtSerializer(TokenObtainPairSerializer):
    username_field = "email"
    email = serializers.EmailField(write_only=True)
    password = serializers.CharField(write_only=True)

    default_error_messages = {
        "invalid_credentials": "Invalid email or password.",
        "inactive_account": "This account is inactive.",
    }

    def validate(self, attrs):
        email = attrs.get("email", "").strip().lower()
        password = attrs.get("password", "")

        user = authenticate(
            request=self.context.get("request"),
            username=email,
            password=password,
        )

        if user is None:
            raise AuthenticationFailed(
                self.error_messages["invalid_credentials"],
            )

        if not user.is_active or user.status == User.Status.INACTIVE:
            raise AuthenticationFailed(
                self.error_messages["inactive_account"],
            )

        refresh = self.get_token(user)
        self.user = user

        return {
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "user": UserSerializer(user).data,
        }
