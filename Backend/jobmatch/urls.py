from django.urls import path
from .views import JobMatchAPIView

urlpatterns = [
    path('matches/', JobMatchAPIView.as_view(), name='job-matches'),
]
