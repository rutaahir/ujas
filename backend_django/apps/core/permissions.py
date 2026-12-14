from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminOrStaff(BasePermission):
    def has_permission(self, request, view):
        u = request.user
        if not u or not u.is_authenticated:
            return False
        if u.is_superuser or u.is_staff:
            return True
        return u.roles.filter(slug__in=['super-admin', 'admin', 'editor']).exists()


class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return IsAdminOrStaff().has_permission(request, view)


class HasPermissionCode(BasePermission):
    """Checks view.required_permission if set."""

    def has_permission(self, request, view):
        u = request.user
        if not u or not u.is_authenticated:
            return False
        if u.is_superuser:
            return True
        code = getattr(view, 'required_permission', None)
        if not code:
            return IsAdminOrStaff().has_permission(request, view)
        return u.has_perm_code(code)
