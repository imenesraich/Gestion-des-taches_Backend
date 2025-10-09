from django.db import models
from django.contrib.auth import get_user_model
User= get_user_model()

class Profile(models.Model):
    user=models.OneToOneField(User,on_delete=models.CASCADE)
    phone_number=models.CharField(max_length=15,blank=True, null=True)
    profile_picture=models.ImageField(upload_to='profile_pictures/', blank=True, null=True)
    date_created=models.DateTimeField(auto_now_add=True)
    date_LastLogin=models.DateTimeField(auto_now=True)
    def __str__(self):
        return f"Profile of {self.user.username}"



class category(models.Model):
    name = models.CharField(max_length=200)
    def __str__(self):
        return self.name
class Task (models.Model):
    # category= models.ForeignKey(
    #     category, on_delete=models.PROTECT, default=1
    # )
    class TaskObjects (models.Manager):
        def get_queryset(self):
            return super().get_queryset().filter(status=Task.Status.A_FAIRE)
    title = models.CharField(max_length=200)
    description = models.TextField()
    # centraliser les choix dans une class
    class Status(models.TextChoices):
        A_FAIRE = "A faire", "A faire"
        EN_COURS = "En cours", "En cours"
        TERMINEE = "Terminée", "Terminée"

    # class Priority(models.TextChoices):
    #     BASSE = "Basse", "Basse"
    #     MOYENNE = "Moyenne", "Moyenne"
    #     HAUTE = "Haute", "Haute"
    status= models.CharField (
        max_length=40,
        choices=Status.choices,
        default=Status.A_FAIRE,
    )
    priorite= models.CharField (
        max_length=40,
        choices= [
            ("Basse", "Basse"),
            # ce qui est stocker dans la bdd et ce qui est afficher dans admin
            ("Haute", "Haute"),
            ("Moyenne", "Moyenne"),
        ],
        default="Moyenne",
    )
    due_date= models.DateField()
    created_at= models.DateTimeField(auto_now_add=True)
    updated_at= models.DateTimeField(auto_now=True)
    user=models.ForeignKey(User,on_delete=models.CASCADE)
    # what???
    objects= models.Manager()
    Taskobjects= TaskObjects()
    class Meta: 
         ordering = ['-created_at', '-id']

    def __str__(self):
        return self.title
 

