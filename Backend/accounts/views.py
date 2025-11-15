from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from jobmatch.utils import match_jobs_for_user
from .models import User
from .serializers import RegisterSerializer, UserSerializer

from jobs.models import Job
from jobs.serializers import JobSerializer
from resources.models import LearningResource
from resources.serializers import LearningResourceSerializer
from rest_framework.parsers import MultiPartParser, FormParser

from transformers import AutoTokenizer, AutoModelForSeq2SeqLM, pipeline
import torch
import json


class ProfileUpdateView(APIView):
    parser_classes = [MultiPartParser, FormParser]

    def patch(self, request):
        user = request.user
        serializer = UserSerializer(user, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ------------------- Registration / OTP / Login / Profile -------------------
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer

    def perform_create(self, serializer):
        serializer.save()


class VerifyOTPView(APIView):
    def post(self, request):
        email = request.data.get("email")
        otp = request.data.get("otp")
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": "Invalid email"}, status=status.HTTP_400_BAD_REQUEST)
        if user.email_otp == otp:
            user.is_verified = True
            user.email_otp = ""
            user.save()
            return Response({"message": "Account verified successfully"})
        return Response({"error": "Invalid OTP"}, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    def post(self, request):
        email = request.data.get("email")
        password = request.data.get("password")
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({"error": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)
        if not user.check_password(password):
            return Response({"error": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)
        if not user.is_verified:
            return Response({"error": "Your account is not verified"}, status=status.HTTP_403_FORBIDDEN)
        refresh = RefreshToken.for_user(user)
        return Response({"refresh": str(refresh), "access": str(refresh.access_token)})


class ProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user


# ------------------- Simplified Dashboard -------------------
class DashboardAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        profile = getattr(user, 'user_profile', None)

        user_skills = getattr(profile, 'skills', []) or []
        experience_level = getattr(profile, 'experience_level', "")
        preferred_track = getattr(profile, 'preferred_career_track', "")

        # ------------------- User Profile -------------------
        response_data = {
            'user_type': user.user_type,
            'user_profile': {
                'full_name': user.full_name,
                'email': user.email,
                'education_level': getattr(user, 'education_level', None),
                'experience_level': experience_level,
                'preferred_career_track': preferred_track,
                'skills': user_skills,
                'is_verified': user.is_verified,
            }
        }

        # ------------------- Candidate Dashboard -------------------
        if user.user_type == 'candidate':
            matched_jobs = match_jobs_for_user(user)  
            response_data['matched_jobs'] = matched_jobs[:10]

        # ------------------- Recruiter Dashboard -------------------
        if user.user_type == 'recruiter':
            posted_jobs = Job.objects.filter(created_by=user).order_by('-created_at')
            response_data['posted_jobs'] = JobSerializer(posted_jobs, many=True).data

        return Response(response_data)