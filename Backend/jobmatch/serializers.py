from rest_framework import serializers

class JobMatchSerializer(serializers.Serializer):
    job_id = serializers.IntegerField()
    title = serializers.CharField()
    company = serializers.CharField()
    match_percentage = serializers.FloatField()
    matched_skills = serializers.ListField(child=serializers.CharField())
    missing_skills = serializers.ListField(child=serializers.CharField())
    apply_links = serializers.DictField(child=serializers.CharField())
