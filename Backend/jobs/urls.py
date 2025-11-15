from django.urls import path
from .views import JobListAPIView, JobDetailAPIView, JobCreateAPIView, JobFilterOptionsAPIView, RelatedJobsAPIView, AllJobApplicationsAPIView
from .views import JobApplicationViewSet
job_app = JobApplicationViewSet.as_view({
    'get': 'list',
    'post': 'create'
})
urlpatterns = [
    path('', JobListAPIView.as_view(), name='job-list'),
    path('create/', JobCreateAPIView.as_view(), name='job-create'),
    path('<int:id>/', JobDetailAPIView.as_view(), name='job-detail'),
    path('filters/', JobFilterOptionsAPIView.as_view(), name='job-filters'),
    path('related/', RelatedJobsAPIView.as_view(), name='related-jobs'), 
    path('job-applications/', job_app, name='jobapplication-list-create'),
    path('recruiter/applied/', AllJobApplicationsAPIView.as_view(), name='recruiter-applied'),
    
]
