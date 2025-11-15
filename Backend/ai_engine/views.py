from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.parsers import MultiPartParser, FormParser
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
import torch
import os
import fitz  
# Load AI model and tokenizer globally
MODEL_NAME = "google/flan-t5-base"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)

# views.py
from rest_framework.permissions import IsAuthenticated
from jobs.models import Job
from jobs.serializers import JobSerializer

class ExtractSkillsAPIView(APIView):
    # Remove parser_classes if you don't send files
    def post(self, request, *args, **kwargs):
        # Use stored CV file
        cv_file = getattr(request.user, "cv_file", None)

        if not cv_file:
            return Response("CV file not provided", status=400)

        try:
            text = ""
            if str(cv_file).endswith(".pdf"):
                import fitz
                doc = fitz.open(cv_file.path)   # ✅ use path
                for page in doc:
                    text += page.get_text()
                doc.close()
            else:
                with open(cv_file.path, "r", encoding="utf-8") as f:
                    text = f.read()

            # AI analysis...
            prompt = f"""Extract skills from CV:\n{text}"""
            inputs = tokenizer(prompt, return_tensors="pt", max_length=1024, truncation=True)
            outputs = model.generate(**inputs, max_length=256)
            result_text = tokenizer.decode(outputs[0], skip_special_tokens=True)

            return Response({"analysis": result_text})

        except Exception as e:
            return Response({"error": str(e)}, status=500)
class GenerateCVLocalAPIView(APIView):
    def post(self, request, *args, **kwargs):

        try:
            data = request.data
            print(data)

           
            prompt = f"""
Generate a clean, professional CV based on the following information:

Name: {data.get('name', '')}
Email: {data.get('email', '')}
Phone: {data.get('phone', '')}
Skills: {data.get('skills', '')}
Education: {data.get('education', '')}
Experience: {data.get('experience', '')}
Projects: {data.get('projects', '')}
Certifications: {data.get('certifications', '')}
Languages: {data.get('languages', '')}

Write the CV in a professional, clean format.
"""

            # Generate using your existing local model
            inputs = tokenizer(prompt, return_tensors="pt", max_length=1024, truncation=True)
            outputs = model.generate(**inputs, max_length=512)
            cv_text = tokenizer.decode(outputs[0], skip_special_tokens=True)

            return Response({"cv": cv_text})

        except Exception as e:
            return Response({"error": str(e)}, status=500)
