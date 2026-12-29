from django.shortcuts import render
from .models import AboutDetail

# Create your views here.


def show_about(request):
    details = AboutDetail.objects.latest("updated_on")
    return render(request, "about/about_details.html", {"details": details})
