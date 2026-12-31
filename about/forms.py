from django import forms
from .models import CollaborateRequest


class CollaboratorForm(forms.ModelForm):

    class Meta:
        model = CollaborateRequest
        fields = ('name', 'email', 'message',)
