from django.urls import path
from .views import ExtractSkillsAPIView,GenerateCVLocalAPIView

urlpatterns = [
    path("extract-skills/", ExtractSkillsAPIView.as_view()),
    path("generate-cv/", GenerateCVLocalAPIView.as_view()),
]
