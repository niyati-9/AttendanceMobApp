from django.contrib.auth import authenticate, login, logout
from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.authtoken.models import Token

from .models import User


def _serialize_user(user):
    return {
        'username': user.username,
        'email': user.email,
        'role': user.role,
        'full_name': user.get_full_name(),
    }


@api_view(['POST'])
@permission_classes([AllowAny])
def login_api(request):
    username = request.data.get('username') or request.data.get('email')
    password = request.data.get('password')

    if not username or not password:
        return Response({'detail': 'Username and password are required.'}, status=400)

    user = authenticate(request, username=username, password=password)
    if not user:
        return Response({'detail': 'Invalid credentials.'}, status=400)

    login(request, user)
    token, _ = Token.objects.get_or_create(user=user)
    return Response({'user': _serialize_user(user), 'token': token.key})


@api_view(['POST'])
@permission_classes([AllowAny])
def signup_api(request):
    full_name = request.data.get('full_name')
    email = request.data.get('email')
    password = request.data.get('password')

    if not full_name or not email or not password:
        return Response({'detail': 'Full name, email, and password are required.'}, status=400)

    base_username = email.split('@')[0]
    username = base_username
    counter = 1
    while User.objects.filter(username=username).exists():
        username = f'{base_username}_{counter}'
        counter += 1

    first_name, *rest = full_name.strip().split(' ')
    last_name = ' '.join(rest) if rest else ''

    user = User.objects.create_user(
        username=username,
        email=email,
        password=password,
        first_name=first_name,
        last_name=last_name,
        role='student',
    )

    login(request, user)
    token, _ = Token.objects.get_or_create(user=user)
    return Response({'user': _serialize_user(user), 'token': token.key}, status=201)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_api(request):
    Token.objects.filter(user=request.user).delete()
    logout(request)
    return Response({'detail': 'Logged out successfully.'})
