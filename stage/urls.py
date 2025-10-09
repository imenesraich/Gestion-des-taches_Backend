
from django.contrib import admin
from django.urls import include, path
from rest_framework import routers
from rest_framework.authtoken.views import obtain_auth_token
from tasks import views
from django.conf import settings
from django.conf.urls.static import static
# from rest_framework_simplejwt.views import (
#     TokenObtainPairView,
#     TokenRefreshView,
# )
# router permet de cree des url apartir des views automatiquement 
router = routers.DefaultRouter()
router.register(r'users', views.UserViewSet)
router.register(r'tasks',views.TaskViewSet)

# creat toutes les URLs necessaires pour l’API des users
router.register(r'groups', views.GroupViewSet)
router.register(r'profiles', views.ProfileViewSet)

urlpatterns = [
    path('api/login/',obtain_auth_token, name='api_token_auth'),
    path('api/logout/',views.logoutView.as_view()),
    path('admin/', admin.site.urls), 
    path('api/passwordChange/', views.changePasswordView.as_view(), name='passwordChange'),
    path("api/register/", views.register, name="register"), 
    path('api/image-upload/', views.UploadImageView.as_view(), name='upload-image'),
    path('api/', include(router.urls) , name='taskslist'),
    path('api-auth/', include('rest_framework.urls',namespace='rest_framework')),
#      path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),   # obtenir un token
#     path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),  # rafraîchir un token
 ]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)