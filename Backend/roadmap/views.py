from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import RoadmapRequestSerializer
from .ai_model import generate_ai
from .prompt_builder import build_prompt


class GenerateRoadmap(APIView):
    def post(self, request):
        serializer = RoadmapRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        data = serializer.validated_data

        prompt = build_prompt(
            skills=data["skills"],
            target_role=data["target_role"],
            weeks=data["weeks"],
            hours=data.get("hours", 10)
        )

        output = generate_ai(prompt)

        return Response({
            "roadmap": output
        })
