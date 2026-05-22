import asyncio
from db import db
from models import JobCreate
from datetime import datetime
from services.ai_service import detect_fraud_job

async def test_create():
    job = JobCreate(
        title="Test Job",
        description="Test desc",
        category="Test Cat",
        location="Test Loc",
        salary="1000",
        employer_id=None,
        requirements=[],
        status="open",
        is_fake=False,
        location_geo=None,
        coordinates=None,
        city=None,
        village=None,
        urgent_hiring=False,
        full_time=True,
        experience_required=None,
        required_skills=[]
    )
    current_user = {
        "_id": "64c3b5d2f1a2b3c4d5e6f7a8",
        "role": "employer"
    }

    try:
        # AI Fraud Detection
        fraud_check = await detect_fraud_job(job.dict())
        if fraud_check.get("is_fraud"):
            job.is_fake = True
        
        job_dict = job.dict()
        job_dict["employer_id"] = current_user["_id"]
        job_dict["created_at"] = datetime.now()
        result = await db.jobs.insert_one(job_dict)
        job_dict["_id"] = str(result.inserted_id)
        
        # Now let's try to parse it into JobResponse
        from models import JobResponse
        try:
            resp = JobResponse(**job_dict)
            print("Response parse successful!")
        except Exception as e:
            print("Pydantic parse failed:", str(e))

    except Exception as e:
        import traceback
        traceback.print_exc()

asyncio.run(test_create())
