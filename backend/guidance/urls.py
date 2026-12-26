from django.urls import path

from .views import form_detail

urlpatterns = [
    path("forms/<slug:code>/", form_detail, name="form-detail"),
]
