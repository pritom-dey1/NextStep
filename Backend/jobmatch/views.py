from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .utils import match_jobs_for_user
from .serializers import JobMatchSerializer

class JobMatchAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        matched_jobs = match_jobs_for_user(user)
        serializer = JobMatchSerializer(matched_jobs, many=True)
        return Response(serializer.data)
