from django.urls import path
from .views import CareerBotAPIView

urlpatterns = [
    path("query/", CareerBotAPIView.as_view(), name="careerbot-query"),
]
