from fastapi import APIRouter, Depends, HTTPException
from db import get_db
from routes.auth import get_current_user
from models import UserResponse, JobResponse
from bson import ObjectId

router = APIRouter(prefix="/admin", tags=["Admin"])

async def check_admin(current_user=Depends(get_current_user)):
    if current_user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user

@router.get("/stats")
async def get_admin_stats(db=Depends(get_db), _=Depends(check_admin)):
    user_count = await db.users.count_documents({})
    worker_count = await db.users.count_documents({"role": "worker"})
    employer_count = await db.users.count_documents({"role": "employer"})
    job_count = await db.jobs.count_documents({})
    app_count = await db.applications.count_documents({})
    fake_jobs = await db.jobs.count_documents({"is_fake": True})
    
    return {
        "total_users": user_count,
        "workers": worker_count,
        "employers": employer_count,
        "total_jobs": job_count,
        "total_applications": app_count,
        "fake_jobs": fake_jobs
    }

@router.get("/users", response_model=list[UserResponse])
async def get_all_users(db=Depends(get_db), _=Depends(check_admin)):
    users = await db.users.find().to_list(100)
    for user in users:
        user["_id"] = str(user["_id"])
    return users

@router.get("/jobs", response_model=list[JobResponse])
async def get_all_jobs(db=Depends(get_db), _=Depends(check_admin)):
    jobs = await db.jobs.find().to_list(100)
    for job in jobs:
        job["_id"] = str(job["_id"])
    return jobs

@router.patch("/verify-worker/{user_id}")
async def verify_worker(user_id: str, db=Depends(get_db), _=Depends(check_admin)):
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {"aadhaar_verified": True, "trust_score": 5.0}}
    )
    return {"message": "Worker verified"}

@router.delete("/jobs/{job_id}")
async def delete_job_admin(job_id: str, db=Depends(get_db), _=Depends(check_admin)):
    await db.jobs.delete_one({"_id": ObjectId(job_id)})
    return {"message": "Job removed by admin"}

@router.delete("/users/{user_id}")
async def delete_user_admin(user_id: str, db=Depends(get_db), _=Depends(check_admin)):
    await db.users.delete_one({"_id": ObjectId(user_id)})
    return {"message": "User removed by admin"}
