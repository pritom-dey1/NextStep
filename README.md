NextStep -- Intelligent Career & Job Matching Platform

NextStep is a full-stack AI-powered career development and job-matching
platform. It provides smart CV skill extraction, intelligent job
recommendation, skill-gap analysis, personalized roadmaps, career
assistant chatbot, and CV/profile generation.

🚀 Features 1. Smart Skill Extraction (AI/NLP)

Upload CV or paste content

Extracts:

Skills

Tools & Technologies

Relevant Career Roles

Shows editable tags

Transparent & explainable skill parsing

Local NLP + optional AI (LLM API)

2.  Intelligent Job Matching

Match scores based on:

Skill overlap

Experience fit

User preference alignment

Detailed match insights

Missing skills highlighted

External platform suggestions (LinkedIn, BDJobs, Glassdoor)

3.  Skill Gap Analysis

Shows missing skills

Auto-suggests resources

Personalized recommendations from resources module

4.  AI-Powered Career Roadmap

Inputs:

Current skills

Target role

Timeframe (3/6 months)

Output:

Step-wise actionable plan

Learning phases

Project ideas

Application timeline

Saved for user & downloadable

5.  CareerBot / Mentor Assistant

Q&A support for:

Role suggestions

Learning path guidance

Internship/job improvement advice

Context-aware

SDG-8 aligned career support

6.  CV / Profile Assistant

Generate clean CV layout

Improve summary & project bullet points

Portfolio improvement suggestions

🏗️ Tech Stack Backend

Django 5

Django REST Framework

JWT Auth (SimpleJWT)

NLP: sentence-transformers / sklearn

File Parsing: pdfplumber, PyPDF2, PyMuPDF

AI Engines

Frontend

React + Vite

Tailwind CSS + DaisyUI

React Router

Axios

Lucide Icons

Leaflet (Maps)



⚙️ Backend Setup 1️⃣ Create virtual environment python -m venv venv
source venv/bin/activate (Linux/Mac)
venv`\Scripts`{=tex}`\activate         `{=tex}(Windows)

2️⃣ Install dependencies pip install -r requirements.txt

3️⃣ Create .env SECRET_KEY=your-secret-key DEBUG=True

4️⃣ Run migrations python manage.py migrate

5️⃣ Run server python manage.py runserver

🖥️ Frontend Setup 1️⃣ Navigate to frontend cd frontend

2️⃣ Install dependencies npm install

3️⃣ Start dev server npm run dev

🔌 API Endpoints 🔐 Auth / Accounts

Base: /api/accounts/

Method Endpoint Description POST register/ User registration POST login/
Obtain JWT token POST token/refresh/ Refresh JWT GET profile/ Get user
profile POST profile-update/ Update profile POST verify-otp/ OTP
verification GET dashboard/ Dashboard stats

🧠 AI Engine

Base: /api/

Method Endpoint Description POST extract-skills/ Extract skills from
CV/profile POST generate-cv/ Generate CV from user data

🎯 Job Matching

Base: /api/jobmatch/

Method Endpoint Description GET matches/ Return job matches with % score

💼 Jobs

Base: /api/jobs/

Method Endpoint Description GET \`\` All jobs POST create/ Create job
GET `<id>`{=html}/ Job details GET filters/ All filter options GET
related/ Related jobs GET/POST job-applications/ Apply & list applies
GET recruiter/applied/ Recruiter job applications

📘 Learning Resources

Base: /api/resources/

Method Endpoint Description GET \`\` All resources POST create/ Add new
learning resource GET `<id>`{=html}/ Single resource

🛤️ Career Roadmap

Base: /roadmap/

Method Endpoint Description POST generate/ Generate AI-powered roadmap

🤖 CareerBot

Base: /careerbot/

Method Endpoint Description POST Any route Chat with AI assistant

📦 Requirements

(Your full requirements.txt is already included in repo)

📜 License

MIT License --- free for personal or commercial use.

🤝 Contribution

Pull requests are welcome. Open an issue for feature requests or bug
reports.

📢 Author

Developed by Pritom Dey And Abdullah-all Mojahid
This project was created for NEXTZEN HACKATHON 2025

