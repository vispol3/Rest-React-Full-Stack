from django.db import models
from django.contrib.auth.models import User


# Create your models here.
class Note(models.Model):
    title = models.CharField(max_length=100)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    #one-to-many
    author = models.ForeignKey(User, #we are linking to other data sourse
                               on_delete=models.CASCADE, #if we delete USer, the Note will also be deleted
                               related_name="notes") #tells what field name we want to put on the user that references all of its notes

    def __str__(self):
        return self.title