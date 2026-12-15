from rest_framework.views import exception_handler
from rest_framework.response import Response


def api_success(data=None, message='OK', status_code=200, meta=None):
    payload = {'success': True, 'message': message, 'data': data}
    if meta is not None:
        payload['meta'] = meta
    return Response(payload, status=status_code)


def api_error(message='Error', status_code=400, errors=None):
    payload = {'success': False, 'message': message}
    if errors is not None:
        payload['errors'] = errors
    return Response(payload, status=status_code)


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)
    if response is not None:
        detail = response.data
        msg = 'Request failed'
        if isinstance(detail, dict):
            if 'detail' in detail:
                msg = str(detail['detail'])
            else:
                for key, val in detail.items():
                    first = val[0] if isinstance(val, list) and val else val
                    msg = f'{key}: {first}'
                    break
        elif isinstance(detail, list) and detail:
            msg = str(detail[0])
        response.data = {
            'success': False,
            'message': msg,
            'errors': detail,
        }
    return response
