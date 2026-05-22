from fastapi import APIRouter, Depends, HTTPException
from models import JobCreate, JobResponse
from db import get_db
from services.ai_service import detect_fraud_job
from bson import ObjectId
from datetime import datetime
from routes.auth import get_current_user
from services.ai_service import get_job_recommendations

router = APIRouter(prefix="/jobs", tags=["Jobs"])

@router.post("/", response_model=JobResponse)
async def create_job(job: JobCreate, db=Depends(get_db), current_user=Depends(get_current_user)):
    try:
        if current_user["role"] != "employer":
            raise HTTPException(status_code=403, detail="Only employers can create jobs")
        
        # AI Fraud Detection
        fraud_check = await detect_fraud_job(job.dict())
        if fraud_check.get("is_fraud"):
            job.is_fake = True
        
        job_dict = job.dict()
        job_dict["employer_id"] = current_user["_id"]
        job_dict["created_at"] = datetime.now()
        result = await db.jobs.insert_one(job_dict)
        job_dict["_id"] = str(result.inserted_id)
        return job_dict
    except Exception as e:
        print(f"Exception in create_job: {e}")
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/", response_model=list[JobResponse])
async def get_jobs(
    query: str = None,
    category: str = None, 
    location: str = None, 
    lat: float = None, 
    lng: float = None, 
    radius: int = 50, # in km
    db=Depends(get_db)
):
    db_query = {"is_fake": False}
    if category:
        db_query["category"] = category
    if location:
        db_query["location"] = {"$regex": location, "$options": "i"}
    if query:
        db_query["$or"] = [
            {"title": {"$regex": query, "$options": "i"}},
            {"company": {"$regex": query, "$options": "i"}},
            {"description": {"$regex": query, "$options": "i"}},
        ]
    
    if lat is not None and lng is not None:
        db_query["location_geo"] = {
            "$near": {
                "$geometry": {
                    "type": "Point",
                    "coordinates": [lng, lat]
                },
                "$maxDistance": radius * 1000 # convert km to meters
            }
        }
    
    jobs = await db.jobs.find(db_query).to_list(100)
    for job in jobs:
        job["_id"] = str(job["_id"])
    return jobs


@router.get("/my-jobs", response_model=list[JobResponse])
async def get_my_jobs(db=Depends(get_db), current_user=Depends(get_current_user)):
    if current_user["role"] != "employer":
        raise HTTPException(status_code=403, detail="Only employers can access this")
    
    jobs = await db.jobs.find({"employer_id": current_user["_id"]}).to_list(100)
    for job in jobs:
        job["_id"] = str(job["_id"])
    return jobs

@router.put("/{job_id}", response_model=JobResponse)
async def update_job(job_id: str, job_update: JobCreate, db=Depends(get_db), current_user=Depends(get_current_user)):
    existing_job = await db.jobs.find_one({"_id": ObjectId(job_id)})
    if not existing_job:
        raise HTTPException(status_code=404, detail="Job not found")
    if str(existing_job["employer_id"]) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized to edit this job")
    
    job_dict = job_update.dict()
    job_dict["employer_id"] = current_user["_id"]
    job_dict["updated_at"] = datetime.now()
    
    await db.jobs.update_one({"_id": ObjectId(job_id)}, {"$set": job_dict})
    job_dict["_id"] = job_id
    return job_dict

@router.delete("/{job_id}")
async def delete_job(job_id: str, db=Depends(get_db), current_user=Depends(get_current_user)):
    existing_job = await db.jobs.find_one({"_id": ObjectId(job_id)})
    if not existing_job:
        raise HTTPException(status_code=404, detail="Job not found")
    if str(existing_job["employer_id"]) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized to delete this job")
    
    await db.jobs.delete_one({"_id": ObjectId(job_id)})
    return {"message": "Job deleted successfully"}

@router.get("/{job_id}", response_model=JobResponse)
async def get_job(job_id: str, db=Depends(get_db)):
    job = await db.jobs.find_one({"_id": ObjectId(job_id)})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    job["_id"] = str(job["_id"])
    return job

