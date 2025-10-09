from django.contrib import admin
from .models import Task  # import le model
from .models import Profile
from .models import category    
admin.site.register(Profile)  
admin.site.register(category)
admin.site.register(Task)  

