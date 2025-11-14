def build_prompt(skills, target_role, weeks, hours):
    return f"""
You are a professional career mentor.
Create a step-by-step learning roadmap.

Skills: {", ".join(skills)}
Target Role: {target_role}
Duration: {weeks} weeks
Available hours per week: {hours}

Output format:
- Summary
- Weekly plan (Week 1, Week 2, ...)
- Key technologies
- Mini projects
- When to start applying for jobs
Keep the response compact and simple.
"""
