from fastapi import APIRouter, Depends, HTTPException
from db import get_db
from routes.auth import get_current_user
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/user", tags=["User Actions"])

@router.post("/bookmark/{job_id}")
async def toggle_bookmark(job_id: str, db=Depends(get_db), current_user=Depends(get_current_user)):
    user = await db.users.find_one({"_id": ObjectId(current_user["_id"])})
    bookmarks = user.get("bookmarks", [])
    
    if job_id in bookmarks:
        bookmarks.remove(job_id)
        action = "removed"
    else:
        bookmarks.append(job_id)
        action = "added"
    
    await db.users.update_one(
        {"_id": ObjectId(current_user["_id"])},
        {"$set": {"bookmarks": bookmarks}}
    )
    return {"message": f"Job {action} from bookmarks", "bookmarks": bookmarks}

@router.get("/notifications")
async def get_notifications(db=Depends(get_db), current_user=Depends(get_current_user)):
    user = await db.users.find_one({"_id": ObjectId(current_user["_id"])})
    return user.get("notifications", [])

@router.post("/notifications/read/{notif_id}")
async def mark_notification_read(notif_id: str, db=Depends(get_db), current_user=Depends(get_current_user)):
    # Simple logic: we find the notification in the list and mark it
    await db.users.update_one(
        {"_id": ObjectId(current_user["_id"]), "notifications.id": notif_id},
        {"$set": {"notifications.$.read": True}}
    )
    return {"message": "Notification marked as read"}

async def add_notification(user_id: str, title: str, message: str, type: str, db):
    notif = {
        "id": str(ObjectId()),
        "title": title,
        "message": message,
        "type": type,
        "read": False,
        "created_at": datetime.now()
    }
    await db.users.update_one(
        {"_id": ObjectId(user_id)},
        {"$push": {"notifications": {"$each": [notif], "$position": 0}}}
    )
