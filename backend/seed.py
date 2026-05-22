import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime

# Connect to MongoDB
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "workforce_db")

client = AsyncIOMotorClient(MONGODB_URL)
db = client[DATABASE_NAME]

async def seed_jobs():
    print("Seeding database with sample jobs...")
    
    # Check if we already have jobs
    count = await db.jobs.count_documents({})
    if count > 0:
        print(f"Database already has {count} jobs. Skipping seed.")
        return

    sample_jobs = [
        { "title": "Senior Electrician", "company": "VoltTech Solutions", "location": "Ahmedabad", "salary": "₹45/hr", "type": "Full-time", "category": "Electrician", "description": "Experienced electrician needed for residential and commercial projects", "employer_id": "seed", "is_fake": False, "created_at": datetime.now() },
        { "title": "Commercial Plumber", "company": "FlowRight Systems", "location": "Navsari", "salary": "₹40/hr", "type": "Contract", "category": "Plumber", "description": "Large-scale plumbing projects", "employer_id": "seed", "is_fake": False, "created_at": datetime.now() },
        { "title": "Master Carpenter", "company": "BuildMaster Inc", "location": "Vadodara", "salary": "₹50/hr", "type": "Full-time", "category": "Carpenter", "description": "Custom furniture and woodwork", "employer_id": "seed", "is_fake": False, "created_at": datetime.now() },
        { "title": "Brick Mason", "company": "MasonWorks", "location": "Anand", "salary": "₹38/hr", "type": "Full-time", "category": "Mason", "description": "Brick and stone masonry", "employer_id": "seed", "is_fake": False, "created_at": datetime.now() },
        { "title": "Organic Farmer", "company": "GreenAcres Farm", "location": "Rajkot", "salary": "₹300/day", "type": "Seasonal", "category": "Farmer", "description": "Organic crop cultivation", "employer_id": "seed", "is_fake": False, "created_at": datetime.now() },
        { "title": "Tractor Operator", "company": "FarmMachinery Co", "location": "Morbi", "salary": "₹400/day", "type": "Seasonal", "category": "Tractor Driver", "description": "Operate tractors for farming", "employer_id": "seed", "is_fake": False, "created_at": datetime.now() },
        { "title": "Hair Stylist", "company": "SalonPro", "location": "Surat", "salary": "₹30/hr", "type": "Full-time", "category": "Beautician", "description": "Hair cutting and styling", "employer_id": "seed", "is_fake": False, "created_at": datetime.now() },
        { "title": "Delivery Driver", "company": "FastDeliver", "location": "Bharuch", "salary": "₹35/hr", "type": "Full-time", "category": "Driver", "description": "Package and food delivery", "employer_id": "seed", "is_fake": False, "created_at": datetime.now() }
    ]
    
    await db.jobs.insert_many(sample_jobs)
    print("Successfully seeded database with sample jobs!")

if __name__ == "__main__":
    asyncio.run(seed_jobs())
