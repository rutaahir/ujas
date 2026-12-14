import time
from django.utils.deprecation import MiddlewareMixin


def get_client_ip(request):
    xff = request.META.get('HTTP_X_FORWARDED_FOR')
    if xff:
        return xff.split(',')[0].strip()
    return request.META.get('REMOTE_ADDR')


def record_audit(request, action, resource_type, resource_id='', summary='', changes=None):
    from apps.core.models import AuditLog

    user = getattr(request, 'user', None)
    actor = user if (user and getattr(user, 'is_authenticated', False)) else None
    AuditLog.objects.create(
        actor=actor,
        actor_email=actor.email if actor else 'anonymous',
        action=action,
        resource_type=resource_type,
        resource_id=str(resource_id),
        summary=summary[:500],
        changes=changes or {},
        ip_address=get_client_ip(request) if request else None,
        user_agent=(request.META.get('HTTP_USER_AGENT', '')[:500]) if request else '',
    )


class RequestAuditMiddleware(MiddlewareMixin):
    def process_request(self, request):
        request._start_time = time.monotonic()

    def process_response(self, request, response):
        if request.path.startswith('/api/') and not request.path.startswith('/api/health'):
            try:
                from apps.core.models import SystemLog

                duration = round((time.monotonic() - getattr(request, '_start_time', time.monotonic())) * 1000, 2)
                level = 'ERROR' if response.status_code >= 500 else ('WARNING' if response.status_code >= 400 else 'INFO')
                SystemLog.objects.create(
                    level=level,
                    module='api',
                    method=request.method,
                    path=request.path[:500],
                    status_code=response.status_code,
                    duration_ms=duration,
                    message=f'{request.method} {request.path} -> {response.status_code}',
                )
            except Exception:
                pass
        return response
