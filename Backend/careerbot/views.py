from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
import torch

MODEL_NAME = "google/flan-t5-base"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)

class CareerBotAPIView(APIView):
    def post(self, request, *args, **kwargs):
        query = request.data.get("query")
        if not query:
            return Response({"error": "Query is required"}, status=status.HTTP_400_BAD_REQUEST)

        prompt = f"""
        You are CareerBot, a mentor assistant for youth employment and SDG 8.
        Answer the following user question in plain, professional, and helpful manner.
        Provide guidance and suggestions, not guarantees.
        User question: "{query}"
        """

        try:
            inputs = tokenizer(prompt, return_tensors="pt", truncation=True, max_length=512)
            outputs = model.generate(**inputs, max_length=256)
            answer = tokenizer.decode(outputs[0], skip_special_tokens=True)
            return Response({"answer": answer})
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
