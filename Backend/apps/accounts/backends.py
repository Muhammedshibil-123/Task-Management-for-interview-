from django.contrib.auth import get_user_model
from django.contrib.auth.backends import ModelBackend
from django.db.models import Q

User = get_user_model()


class EmailUsernameBackend(ModelBackend):
    def authenticate(self, request, username=None, password=None, **kwargs):
        login_value = username or kwargs.get("email") or kwargs.get(User.USERNAME_FIELD)

        if not login_value or not password:
            return None

        try:
            user = User.objects.get(Q(username=login_value) | Q(email=login_value))
        except User.DoesNotExist:
            return None

        if user.check_password(password) and self.user_can_authenticate(user):
            return user

        return None
