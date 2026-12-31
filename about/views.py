from django.shortcuts import render
from .models import AboutDetail
from .forms import CollaboratorForm
from django.contrib import messages


def show_about(request):
    if request.method == "POST":
        collab_form = CollaboratorForm(data=request.POST)
        if collab_form.is_valid():
            collab_form.save()
            messages.add_message(
                request, messages.SUCCESS,
                "Collaboration request received! We'll respond within 2 working days."
            )
    collab_form = CollaboratorForm()
    details = AboutDetail.objects.latest("-updated_on")
    return render(request, "about/about_details.html", {"details": details,
                                                        "collab_form": collab_form})
