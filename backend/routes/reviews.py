from fastapi import APIRouter, Depends, HTTPException
from db import get_db
from routes.auth import get_current_user
from models import ReviewCreate, ReviewResponse
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/reviews", tags=["Reviews"])

async def update_trust_score(user_id: str, db):
    user = await db.users.find_one({"_id": ObjectId(user_id)})
    if not user:
        return
    
    # Calculate Average Rating
    reviews = await db.reviews.find({"reviewee_id": user_id}).to_list(1000)
    if not reviews:
        avg_rating = 0
    else:
        avg_rating = sum(r["rating"] for r in reviews) / len(reviews)
    
    # Trust Score Logic
    # 1. Base Score from Ratings (max 3.5)
    base_rating_score = (avg_rating / 5) * 3.5
    
    # 2. Experience Bonus (max 0.5)
    experience_bonus = min(user.get("completed_jobs", 0), 10) / 20
    
    # 3. Verification Bonus (1.0)
    verification_bonus = 1.0 if user.get("aadhaar_verified") else 0.0
    
    trust_score = round(base_rating_score + experience_bonus + verification_bonus, 2)
    
    # Update User
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": {
            "trust_score": min(trust_score, 5.0),
            "total_rating": avg_rating,
            "review_count": len(reviews)
        }}
    )

@router.post("/", response_model=ReviewResponse)
async def create_review(review: ReviewCreate, db=Depends(get_db), current_user=Depends(get_current_user)):
    # Check if user has already reviewed for this job/person
    existing = await db.reviews.find_one({
        "reviewer_id": current_user["_id"],
        "reviewee_id": review.reviewee_id,
        "job_id": review.job_id
    })
    if existing:
        raise HTTPException(status_code=400, detail="You have already reviewed this")
    
    review_dict = review.dict()
    review_dict["reviewer_id"] = current_user["_id"]
    review_dict["created_at"] = datetime.now()
    
    result = await db.reviews.insert_one(review_dict)
    review_dict["_id"] = str(result.inserted_id)
    
    # Update the reviewee's trust score
    await update_trust_score(review.reviewee_id, db)
    
    return review_dict

@router.get("/{user_id}", response_model=list[dict])
async def get_user_reviews(user_id: str, db=Depends(get_db)):
    reviews = await db.reviews.find({"reviewee_id": user_id}).sort("created_at", -1).to_list(100)
    enriched_reviews = []
    for r in reviews:
        r["_id"] = str(r["_id"])
        # Fetch reviewer name
        reviewer = await db.users.find_one({"_id": ObjectId(r["reviewer_id"])})
        if reviewer:
            r["reviewer_name"] = reviewer.get("name")
            r["reviewer_image"] = reviewer.get("profile_image")
        enriched_reviews.append(r)
    return enriched_reviews
