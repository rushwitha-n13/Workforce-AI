import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from datetime import datetime
import bcrypt

# Connect to MongoDB
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "workforce_db")

client = AsyncIOMotorClient(MONGODB_URL)
db = client[DATABASE_NAME]

async def create_test_user():
    print("Creating test user...")
    
    # Hash password
    password = "testpassword123"
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')
    
    test_user = {
        "name": "Test Worker",
        "email": "worker@test.com",
        "password": hashed_password,
        "role": "worker",
        "phone": "9876543210",
        "location": "Test City",
        "profile_image": None,
        "portfolio_images": [],
        "skills": [],
        "trust_score": 5.0,
        "completed_jobs": 0,
        "total_rating": 0.0,
        "review_count": 0,
        "bookmarks": [],
        "view_history": [],
        "notifications": [],
        "preferred_language": "en",
        "age": None,
        "gender": None,
        "village": None,
        "city": None,
        "district": None,
        "state": None,
        "pincode": None,
        "preferred_work_location": None,
        "preferred_radius": 50,
        "location_geo": None,
        "experience_years": 0,
        "daily_wage": None,
        "monthly_salary": None,
        "languages": [],
        "availability_status": "online",
        "about_me": None,
        "aadhaar_verified": False,
        "crop_specialization": [],
        "equipment_skills": [],
        "seasonal_availability": None,
        "heavy_machinery_exp": False,
        "created_at": datetime.now()
    }
    
    try:
        # Check if user already exists
        existing = await db.users.find_one({"email": "worker@test.com"})
        if existing:
            print("Test user already exists!")
            return
        
        result = await db.users.insert_one(test_user)
        print(f"✓ Test worker user created: {result.inserted_id}")
        print(f"  Email: worker@test.com")
        print(f"  Password: testpassword123")
        print(f"  Role: worker")
    except Exception as e:
        print(f"✗ Error creating test user: {e}")

    # Create test employer
    test_employer = {
        "name": "Test Employer",
        "email": "employer@test.com",
        "password": hashed_password,
        "role": "employer",
        "phone": "9876543211",
        "location": "Test City",
        "profile_image": None,
        "portfolio_images": [],
        "skills": [],
        "trust_score": 5.0,
        "completed_jobs": 0,
        "total_rating": 0.0,
        "review_count": 0,
        "bookmarks": [],
        "view_history": [],
        "notifications": [],
        "preferred_language": "en",
        "age": None,
        "gender": None,
        "village": None,
        "city": None,
        "district": None,
        "state": None,
        "pincode": None,
        "preferred_work_location": None,
        "preferred_radius": 50,
        "location_geo": None,
        "experience_years": 0,
        "daily_wage": None,
        "monthly_salary": None,
        "languages": [],
        "availability_status": "online",
        "about_me": None,
        "aadhaar_verified": False,
        "crop_specialization": [],
        "equipment_skills": [],
        "seasonal_availability": None,
        "heavy_machinery_exp": False,
        "created_at": datetime.now()
    }
    
    try:
        existing = await db.users.find_one({"email": "employer@test.com"})
        if existing:
            print("Test employer user already exists!")
            return
        
        result = await db.users.insert_one(test_employer)
        print(f"✓ Test employer user created: {result.inserted_id}")
        print(f"  Email: employer@test.com")
        print(f"  Password: testpassword123")
        print(f"  Role: employer")
    except Exception as e:
        print(f"✗ Error creating test employer: {e}")

if __name__ == "__main__":
    asyncio.run(create_test_user())
