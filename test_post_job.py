import requests
import json

base_url = "http://localhost:8000"

# 1. Login to get token (using an employer account)
# First let's create one or just try to login if one exists
login_data = {
    "username": "employer_test@example.com",
    "password": "password123"
}

# Try signup first just in case
requests.post(f"{base_url}/auth/signup", json={
    "name": "Test Employer",
    "email": "employer_test@example.com",
    "password": "password123",
    "role": "employer",
    "phone": "1234567890",
    "location": "Mumbai"
})

res = requests.post(f"{base_url}/auth/login", data=login_data)
if res.status_code != 200:
    print("Login failed:", res.text)
    exit(1)

token = res.json()["access_token"]
print("Got token!")

# 2. Post a job
headers = {
    "Authorization": f"Bearer {token}",
    "Content-Type": "application/json"
}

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

res = requests.post(f"{base_url}/jobs/", headers=headers, json=job_data)
print("Post job status:", res.status_code)
print("Response:", res.text)
