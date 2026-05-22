import asyncio
from models import JobResponse
from datetime import datetime

job_dict = {
    "title": "Senior Electrician",
    "description": "Need an electrician",
    "category": "Electrician",
    "location": "Mumbai",
    "salary": "1000",
    "employer_id": "64c3b5d2f1a2b3c4d5e6f7a8",
    "requirements": [],
    "required_skills": [{"name": "Wiring", "level": "Expert"}],
    "full_time": True,
    "urgent_hiring": False,
    "experience_required": "2 years",
    "status": "open",
    "is_fake": False,
    "created_at": datetime.now(),
    "_id": "64c3b5d2f1a2b3c4d5e6f7a8"
}

try:
    resp = JobResponse(**job_dict)
    print("Manual parse success!")
    
    # Simulate FastAPI response serialization
    print(resp.model_dump(by_alias=True))
except Exception as e:
    import traceback
    traceback.print_exc()
