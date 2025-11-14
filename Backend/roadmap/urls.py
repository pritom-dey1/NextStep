from django.urls import path
from .views import GenerateRoadmap

urlpatterns = [
    path("generate/", GenerateRoadmap.as_view())
]
