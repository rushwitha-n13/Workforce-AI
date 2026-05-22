import asyncio
from motor.motor_asyncio import AsyncIOMotorClient

async def check_db():
    client = AsyncIOMotorClient("mongodb://localhost:27017")
    db = client["workforce_db"]
    count = await db.jobs.count_documents({})
    print("Total jobs in DB:", count)
    jobs = await db.jobs.find().to_list(5)
    for j in jobs:
        print(j.get("title"))

asyncio.run(check_db())
