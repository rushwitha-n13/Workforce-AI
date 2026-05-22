from fastapi import APIRouter, Depends, HTTPException
from models import ApplicationCreate, ApplicationResponse
from db import get_db
from routes.auth import get_current_user
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/applications", tags=["Applications"])

@router.post("/", response_model=ApplicationResponse)
async def create_application(application: ApplicationCreate, db=Depends(get_db), current_user=Depends(get_current_user)):
    if current_user["role"] != "worker":
        raise HTTPException(status_code=403, detail="Only workers can apply for jobs")
    
    job = await db.jobs.find_one({"_id": ObjectId(application.job_id)})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    existing_app = await db.applications.find_one({"job_id": application.job_id, "worker_id": current_user["_id"]})
    if existing_app:
        raise HTTPException(status_code=400, detail="You have already applied for this job")

    app_dict = application.dict()
    app_dict["worker_id"] = current_user["_id"]
    app_dict["applied_at"] = datetime.now()
    
    result = await db.applications.insert_one(app_dict)
    app_dict["_id"] = str(result.inserted_id)
    return app_dict

@router.get("/my-applications", response_model=list[dict])
async def get_my_applications(db=Depends(get_db), current_user=Depends(get_current_user)):
    if current_user["role"] != "worker":
        raise HTTPException(status_code=403, detail="Only workers have my-applications")
        
    apps = await db.applications.find({"worker_id": current_user["_id"]}).to_list(100)
    enriched_apps = []
    for app in apps:
        app["_id"] = str(app["_id"])
        # Fetch job title and employer name
        job = await db.jobs.find_one({"_id": ObjectId(app["job_id"])})
        if job:
            app["job_title"] = job.get("title")
            app["job_location"] = job.get("location")
            app["job_salary"] = job.get("salary")
        enriched_apps.append(app)
    return enriched_apps

@router.patch("/{application_id}/status")
async def update_application_status(
    application_id: str, 
    status: str, 
    db=Depends(get_db), 
    current_user=Depends(get_current_user)
):
    app = await db.applications.find_one({"_id": ObjectId(application_id)})
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
        
    job = await db.jobs.find_one({"_id": ObjectId(app["job_id"])})
    if not job or str(job["employer_id"]) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized")
    
    await db.applications.update_one(
        {"_id": ObjectId(application_id)},
        {"$set": {"status": status}}
    )

    # Add notification for worker
    from routes.user import add_notification
    await add_notification(
        app["worker_id"],
        "Application Update",
        f"Your application for '{job.get('title')}' has been marked as '{status}'.",
        "info",
        db
    )

    if status == "completed":

        # Increment completed jobs for worker
        await db.users.update_one(
            {"_id": ObjectId(app["worker_id"])},
            {"$inc": {"completed_jobs": 1}}
        )
        # Update trust score (import and call logic)
        from routes.reviews import update_trust_score
        await update_trust_score(app["worker_id"], db)
        
        # Also potentially for employer
        await db.users.update_one(
            {"_id": ObjectId(current_user["_id"])},
            {"$inc": {"completed_jobs": 1}}
        )
        await update_trust_score(current_user["_id"], db)

    return {"message": "Status updated successfully", "new_status": status}


@router.patch("/{application_id}/response")
async def add_employer_response(
    application_id: str, 
    response: str, 
    db=Depends(get_db), 
    current_user=Depends(get_current_user)
):
    app = await db.applications.find_one({"_id": ObjectId(application_id)})
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
        
    job = await db.jobs.find_one({"_id": ObjectId(app["job_id"])})
    if not job or str(job["employer_id"]) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized")
    
    await db.applications.update_one(
        {"_id": ObjectId(application_id)},
        {"$set": {"employer_response": response}}
    )
    return {"message": "Response added"}

@router.get("/job/{job_id}", response_model=list[dict])
async def get_job_applications(job_id: str, db=Depends(get_db), current_user=Depends(get_current_user)):
    if current_user["role"] != "employer":
        raise HTTPException(status_code=403, detail="Only employers can view job applications")
    
    job = await db.jobs.find_one({"_id": ObjectId(job_id)})
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    if str(job.get("employer_id")) != str(current_user["_id"]):
        raise HTTPException(status_code=403, detail="Not authorized")

    apps = await db.applications.find({"job_id": job_id}).to_list(100)
    enriched_apps = []
    for app in apps:
        app["_id"] = str(app["_id"])
        # Fetch worker info
        worker = await db.users.find_one({"_id": ObjectId(app["worker_id"])})
        if worker:
            app["worker_name"] = worker.get("name")
            app["worker_phone"] = worker.get("phone")
            app["worker_image"] = worker.get("profile_image")
            app["worker_skills"] = worker.get("skills")
        enriched_apps.append(app)
    return enriched_apps

