from rest_framework import generics, filters, permissions
from .models import Job,JobApplication
from .serializers import JobSerializer,JobApplicationSerializer
from rest_framework.viewsets import ModelViewSet

from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import IsAuthenticated , AllowAny
from rest_framework.views import APIView
from rest_framework.response import Response

# ---------------- Pagination ----------------
class JobPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 50

# ---------------- List Jobs ----------------
class JobListAPIView(generics.ListAPIView):
    queryset = Job.objects.all().order_by('-created_at')
    serializer_class = JobSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['location', 'job_type', 'experience_level']
    search_fields = ['title', 'company', 'required_skills']
    pagination_class = JobPagination

# ---------------- Job Detail ----------------
class JobDetailAPIView(generics.RetrieveAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer
    lookup_field = 'id'



# ---------------- Create Job ----------------
class JobCreateAPIView(generics.CreateAPIView):
    queryset = Job.objects.all()
    serializer_class = JobSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class JobFilterOptionsAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        locations = Job.objects.values_list('location', flat=True).distinct()
        roles = Job.objects.values_list('experience_level', flat=True).distinct()
        job_types = Job.objects.values_list('job_type', flat=True).distinct()

        return Response({
            "locations": sorted(list(locations)),
            "roles": sorted(list(roles)),
            "job_types": sorted(list(job_types)),
        })
        
class RelatedJobsAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        profile = getattr(user, "user_profile", None)

        if not profile:
            return Response([])

        # Convert to lowercase
        user_skills = {s.lower() for s in getattr(profile, "skills", [])}

        if not user_skills:
            return Response([])

        related_jobs = []

        for job in Job.objects.all():

            required = {s.lower() for s in (job.required_skills or [])}

            matched = user_skills.intersection(required)

            if matched:
                related_jobs.append(JobSerializer(job).data)

        return Response(related_jobs)
class JobApplicationViewSet(ModelViewSet):
    queryset = JobApplication.objects.all()
    serializer_class = JobApplicationSerializer

class AllJobApplicationsAPIView(generics.ListAPIView):
    serializer_class = JobApplicationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.user_type == "recruiter":
            return JobApplication.objects.filter(job__created_by=user)
        return JobApplication.objects.none()
