from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

# 1. Login to get token
login_data = {
    "username": "employer_test@example.com",
    "password": "password123"
}
res = client.post("/auth/login", data=login_data)
if res.status_code != 200:
    print("Login failed:", res.text)
    exit()

token = res.json()["access_token"]
headers = {"Authorization": f"Bearer {token}"}

job_data = {
    "title": "Senior Electrician",
    "description": "Need an electrician",
    "category": "Electrician",
    "location": "Mumbai",
    "salary": "1000",
    "requirements": [],
    "required_skills": [{"name": "Wiring", "level": "Expert"}],
    "full_time": True,
    "urgent_hiring": False,
    "experience_required": "2 years"
}

try:
    res = client.post("/jobs/", headers=headers, json=job_data)
    print("Status:", res.status_code)
    print("Response:", res.text)
except Exception as e:
    import traceback
    traceback.print_exc()
