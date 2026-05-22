import asyncio
from models import JobCreate
from services.ai_service import detect_fraud_job

async def test_ai():
    job_data = {
        "title": "Senior Electrician",
        "description": "Need an electrician",
        "category": "Electrician",
        "location": "Mumbai",
        "salary": "1000",
        "requirements": [],
        "required_skills": [{"name": "Wiring", "level": "Expert"}],
        "full_time": True,
        "urgent_hiring": False,
        "experience_required": "2 years"
    }
    try:
        fraud_check = await detect_fraud_job(job_data)
        print("Fraud check success:", fraud_check)
    except Exception as e:
        print("Fraud check failed:", str(e))

asyncio.run(test_ai())
