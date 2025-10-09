import re
from .models import Task
from django.shortcuts import render
from django.contrib.auth.models import Group, User
from rest_framework import permissions, viewsets ,generics
from tasks.serializers import GroupSerializer, userSerializer,TaskSerializer,ProfileSerializer
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.parsers import MultiPartParser, FormParser
# from .models import profile
@api_view(["POST"])
@permission_classes([AllowAny]) 
def register(request):
    username = request.data.get("username")
    email = request.data.get("email")
    password = request.data.get("password")

    errors = {}

    if not username:
        errors.setdefault("username", []).append("Username is required.")
    elif len(username) < 3:
        errors.setdefault("username", []).append("Username must be at least 3 characters long.")
    elif not re.match(r'^[A-Za-z0-9_]+$', username):
        errors.setdefault("username", []).append("Username can only contain letters, numbers, and underscores.")
    elif User.objects.filter(username=username).exists():
        errors.setdefault("username", []).append("This username is already taken.")

    if not email:
        errors.setdefault("email", []).append("Email is required.")
    elif not re.match(r"[^@]+@[^@]+\.[^@]+", email):
        errors.setdefault("email", []).append("Invalid email format.")
    elif User.objects.filter(email=email).exists():
        errors.setdefault("email", []).append("This email is already in use.")
    if not password:
        errors.setdefault("password", []).append("Password is required.")
    elif len(password) < 8:
        errors.setdefault("password", []).append("Password must be at least 8 characters long.")
    elif not re.search(r"[0-9]", password):
        errors.setdefault("password", []).append("Password must contain at least one number.")
    if errors:
        return Response(errors, status=status.HTTP_400_BAD_REQUEST)
    user = User.objects.create_user(username=username, email=email, password=password)
    return Response({"message": "User created successfully!"}, status=status.HTTP_201_CREATED)

# Create your views here.
from rest_framework.decorators import action
from .models import Profile

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by('-date_joined')
    serializer_class = userSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=['get'])
    def me(self, request):
        Profile.objects.get_or_create(user=request.user)
        serializer = self.get_serializer(request.user, context={'request': request})  # get_serializer passe context=request
        return Response(serializer.data)

    def update(self, request, *args, **kwargs):
        user = self.get_object()
        data = request.data
        user.first_name = data.get("first_name", user.first_name)
        user.last_name = data.get("last_name", user.last_name)
        user.email = data.get("email", user.email)
        user.save()
        serializer = self.get_serializer(user)
        return Response(serializer.data)
    # def upload_avatar(self, request):
    #     profile, _ = Profile.objects.get_or_create(user=request.user)
    #     file = request.FILES.get('profile_picture')
    #     if not file:
    #         return Response({'error': 'No file provided.'}, status=status.HTTP_400_BAD_REQUEST)

    #     profile.profile_picture = file
    #     profile.save()
    #     return Response({'profile_picture': request.build_absolute_uri(profile.profile_picture.url)})
class UploadImageView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, format=None):
        file = request.FILES.get('image')
        if not file:
            return Response({"error": "No file provided."}, status=status.HTTP_400_BAD_REQUEST)
        if not file.content_type.startswith('image/'):
            return Response({"error": "File is not an image."}, status=status.HTTP_400_BAD_REQUEST)
        if file.size > 2 * 1024 * 1024:  # 2MB limit
            return Response({"error": "Image size should be less than 2MB."}, status=status.HTTP_400_BAD_REQUEST)
        user = request.user
        user.Profile.image = file  # Assuming a OneToOne relationship with a Profile model
        user.Profile.save()
        return Response({"message": "Image uploaded successfully."}, status=status.HTTP_200_OK)
class changePasswordView (APIView):
    permission_classes= [IsAuthenticated]
    def post(self, request):
        user = request.user
        current_password = request.data.get("current_password")
        new_password = request.data.get("new_password")
        if not user.check_password(current_password):
            return Response({"error": "Current password is incorrect."}, status=400)
        if len(new_password) < 8:
            return Response({"error": "New password must be at least 8 characters long."}, status=400)
        if not re.search(r"[0-9]", new_password):
            return Response({"error": "New password must contain at least one number."}, status=400)
        user.set_password(new_password)
        user.save()
        return Response({"message": "Password changed successfully."}, status=200)
class GroupViewSet(viewsets.ModelViewSet):
    queryset = Group.objects.all().order_by('name')
    serializer_class = GroupSerializer
    permission_classes = [permissions.IsAuthenticated]
    
class logoutView (APIView):
    permission_classes= [IsAuthenticated]
    def post(self, request):
        request.user.auth_token.delete()
        return Response({"message":"deconnecté avec succés"}, status=200)
class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all()
    # queryset= Task.Taskobjects.all()
    # can use this if we want to show only the taskes flagged a faire
    serializer_class = TaskSerializer
    permission_classes= [permissions.IsAuthenticated]
    # only the tasks of the logged in user 
    def get_queryset(self):
        return Task.objects.filter(user=self.request.user)

    #assign the logged-in user when creating a task
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
# have permissions to retrieve and destroy   
class TaskDetails(generics.RetrieveDestroyAPIView):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes= [permissions.IsAuthenticated]

class ProfileViewSet(viewsets.ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    @action(detail=False, methods=['get'])
    def me(self, request):
        profile, _ = Profile.objects.get_or_create(user=request.user)
        serializer = self.get_serializer(profile, context={'request': request})
        return Response(serializer.data)

    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated],
            parser_classes=[MultiPartParser, FormParser])
    def upload_avatar(self, request):
        profile, _ = Profile.objects.get_or_create(user=request.user)
        file = request.FILES.get('profile_picture')
        if not file:
            return Response({'error': 'No file provided.'}, status=status.HTTP_400_BAD_REQUEST)

        if not file.content_type.startswith('image/'):
            return Response({'error': 'File is not an image.'}, status=status.HTTP_400_BAD_REQUEST)

        profile.profile_picture = file
        profile.save()
        return Response({'profile_picture': request.build_absolute_uri(profile.profile_picture.url)})
    
""" Concrete View Classes
#CreateAPIView
Used for create-only endpoints.
#ListAPIView
Used for read-only endpoints to represent a collection of model instances.
#RetrieveAPIView
Used for read-only endpoints to represent a single model instance.
#DestroyAPIView
Used for delete-only endpoints for a single model instance.
#UpdateAPIView
Used for update-only endpoints for a single model instance.
##ListCreateAPIView
Used for read-write endpoints to represent a collection of model instances.
RetrieveUpdateAPIView
Used for read or update endpoints to represent a single model instance.
#RetrieveDestroyAPIView
Used for read or delete endpoints to represent a single model instance.
#RetrieveUpdateDestroyAPIView
Used for read-write-delete endpoints to represent a single model instance.
"""