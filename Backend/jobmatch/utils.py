from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
from jobs.models import Job
import fitz

MODEL_NAME = "google/flan-t5-base"
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_NAME)

def extract_skills_from_cv(cv_file_path):
    text = ""
    if cv_file_path.endswith(".pdf"):
        doc = fitz.open(cv_file_path)
        for page in doc:
            text += page.get_text()
        doc.close()
    else:
        with open(cv_file_path, "r", encoding="utf-8") as f:
            text = f.read()

    prompt = f"Extract skills from CV:\n{text}"
    inputs = tokenizer(prompt, return_tensors="pt", max_length=1024, truncation=True)
    outputs = model.generate(**inputs, max_length=256)
    result_text = tokenizer.decode(outputs[0], skip_special_tokens=True)
    skills = [s.strip() for s in result_text.split(",") if s.strip()]
    return set(skills)

def match_jobs_for_user(user):
    # User skills
    user_skills = set(getattr(user, 'skills', []))
    if user.cv_file:
        cv_skills = extract_skills_from_cv(user.cv_file.path)
        user_skills.update(cv_skills)

    user_exp = getattr(user, 'experience_level', "")
    user_track = getattr(user, 'preferred_career_track', "")

    matched_jobs = []

    for job in Job.objects.all():
        job_skills = set(job.required_skills)
        matched = user_skills.intersection(job_skills)
        missing = job_skills - user_skills

        skill_score = len(matched) / len(job_skills) * 100
        exp_score = 100 if user_exp == job.experience_level else 50
        track_score = 100 if user_track == job.track else 0

        match_percentage = round(0.6*skill_score + 0.2*exp_score + 0.2*track_score, 2)

        matched_jobs.append({
            "job_id": job.id,
            "title": job.title,
            "company": job.company,
            "match_percentage": match_percentage,
            "matched_skills": list(matched),
            "missing_skills": list(missing),
            "apply_links": {
                "LinkedIn": f"https://linkedin.com/jobs/{job.id}",
                "BDJobs": f"https://bdjobs.com/job/{job.id}",
                "Glassdoor": f"https://glassdoor.com/job/{job.id}"
            }
        })
    matched_jobs.sort(key=lambda x: x['match_percentage'], reverse=True)
    return matched_jobs
