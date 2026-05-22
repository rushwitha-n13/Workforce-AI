from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Dict
from datetime import datetime
from enum import Enum

class UserRole(str, Enum):
    WORKER = "worker"
    EMPLOYER = "employer"
    ADMIN = "admin"


class SkillLevel(str, Enum):
    BEGINNER = "Beginner"
    INTERMEDIATE = "Intermediate"
    EXPERT = "Expert"

class Skill(BaseModel):
    name: str
    level: SkillLevel = SkillLevel.BEGINNER

class UserBase(BaseModel):
    name: str
    email: EmailStr
    role: UserRole
    phone: str
    location: str
    profile_image: Optional[str] = None
    portfolio_images: List[str] = []
    skills: List[Skill] = []


    trust_score: float = 5.0
    completed_jobs: int = 0
    total_rating: float = 0.0
    review_count: int = 0
    bookmarks: List[str] = []
    view_history: List[str] = []
    notifications: List[Dict] = []

    preferred_language: str = "en"
    age: Optional[int] = None
    gender: Optional[str] = None
    village: Optional[str] = None
    city: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None
    preferred_work_location: Optional[str] = None
    preferred_radius: int = 50  # in kilometers
    location_geo: Optional[Dict] = Field(None, description="GeoJSON Point: {'type': 'Point', 'coordinates': [lng, lat]}")
    experience_years: Optional[float] = 0

    daily_wage: Optional[int] = None
    monthly_salary: Optional[int] = None
    languages: List[str] = []
    availability_status: str = "online"
    about_me: Optional[str] = None
    aadhaar_verified: bool = False
    # Farming Specific Fields
    crop_specialization: List[str] = []
    equipment_skills: List[str] = []
    seasonal_availability: Optional[str] = None
    heavy_machinery_exp: bool = False


class ReviewBase(BaseModel):
    reviewer_id: str
    reviewee_id: str
    job_id: Optional[str] = None
    rating: float = Field(..., ge=1, le=5)
    comment: str
    created_at: datetime = datetime.now()

class ReviewCreate(ReviewBase):
    pass

class ReviewResponse(ReviewBase):
    id: str = Field(alias="_id")



class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: str = Field(alias="_id")
    created_at: datetime = datetime.now()

class JobStatus(str, Enum):
    OPEN = "open"
    CLOSED = "closed"
    IN_PROGRESS = "in_progress"

class JobBase(BaseModel):
    title: str
    description: str
    category: str
    location: str
    salary: str
    employer_id: Optional[str] = None
    requirements: List[str] = []
    status: JobStatus = JobStatus.OPEN
    is_fake: bool = False
    location_geo: Optional[Dict] = Field(None, description="GeoJSON Point: {'type': 'Point', 'coordinates': [lng, lat]}")
    coordinates: Optional[Dict[str, float]] = None

    city: Optional[str] = None
    village: Optional[str] = None
    urgent_hiring: bool = False
    full_time: bool = True
    experience_required: Optional[str] = None
    required_skills: List[Skill] = []


class JobCreate(JobBase):
    pass

class JobResponse(JobBase):
    id: str = Field(alias="_id")
    created_at: datetime = datetime.now()
    match_percentage: Optional[float] = None

class ApplicationStatus(str, Enum):
    APPLIED = "applied"
    VIEWED = "viewed"
    ACCEPTED = "accepted"
    REJECTED = "rejected"
    COMPLETED = "completed"

class ApplicationBase(BaseModel):
    job_id: str
    worker_id: str
    status: ApplicationStatus = ApplicationStatus.APPLIED
    applied_at: datetime = datetime.now()
    resume_url: Optional[str] = None
    employer_response: Optional[str] = None


class ApplicationCreate(ApplicationBase):
    pass

class ApplicationResponse(ApplicationBase):
    id: str = Field(alias="_id")
