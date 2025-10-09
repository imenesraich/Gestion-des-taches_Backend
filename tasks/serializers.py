from django.contrib.auth.models import Group, User
from rest_framework import serializers
from .models  import Task
from .models import Profile
class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model= Profile
        fields = '__all__'
    #    ['id', 'phone_number', 'profile_picture'] 
class userSerializer (serializers.HyperlinkedModelSerializer):
    class Meta:
        model= User
        fields = ['id', 'username', 'first_name', 'last_name', 'email']
class GroupSerializer(serializers.HyperlinkedModelSerializer):
    class Meta:
        model = Group
        fields = '__all__'    
        
class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'
        read_only_fields = ['user']
