from rest_framework import serializers

class RoadmapRequestSerializer(serializers.Serializer):
    skills = serializers.ListField(child=serializers.CharField())
    target_role = serializers.CharField()
    weeks = serializers.IntegerField()
    hours = serializers.IntegerField(required=False)
