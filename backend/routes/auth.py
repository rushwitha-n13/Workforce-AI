from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from datetime import datetime, timedelta
from models import UserCreate, UserResponse, UserRole
from db import get_db
import os
import bcrypt

router = APIRouter(prefix="/auth", tags=["Authentication"])

def get_password_hash(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

SECRET_KEY = os.getenv("SECRET_KEY", "shramsetu_super_secret_key_2026")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 10080 # 7 days

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

async def get_current_user(token: str = Depends(oauth2_scheme), db=Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
        
    user = await db.users.find_one({"email": email})
    if user is None:
        raise credentials_exception
        
    user["_id"] = str(user["_id"])
    return user

# Role-based Authorization Middleware/Helper
class RoleChecker:
    def __init__(self, allowed_roles: list):
        self.allowed_roles = allowed_roles

    def __call__(self, user: dict = Depends(get_current_user)):
        if user["role"] not in self.allowed_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You do not have enough permissions"
            )
        return user

@router.post("/signup", response_model=UserResponse)
async def signup(user: UserCreate, db=Depends(get_db)):
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered with ShramSetu")
    
    user_dict = user.dict()
    user_dict["password"] = get_password_hash(user.password)
    user_dict["created_at"] = datetime.now()
    
    result = await db.users.insert_one(user_dict)
    user_dict["_id"] = str(result.inserted_id)
    return user_dict

@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db=Depends(get_db)):
    user = await db.users.find_one({"email": form_data.username})
    if not user or not verify_password(form_data.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": user["email"], "role": user["role"]})
    return {
        "access_token": access_token, 
        "token_type": "bearer", 
        "user": {
            "name": user["name"],
            "email": user["email"],
            "role": user["role"]
        }
    }

@router.get("/me", response_model=UserResponse)
async def read_users_me(current_user: dict = Depends(get_current_user)):
    return current_user

@router.put("/profile", response_model=UserResponse)
async def update_profile(user_update: dict, current_user: dict = Depends(get_current_user), db=Depends(get_db)):
    # Remove sensitive or immutable fields
    user_update.pop("email", None)
    user_update.pop("password", None)
    user_update.pop("role", None)
    user_update.pop("_id", None)
    user_update.pop("id", None)
    
    await db.users.update_one(
        {"email": current_user["email"]},
        {"$set": user_update}
    )
    
    updated_user = await db.users.find_one({"email": current_user["email"]})
    updated_user["_id"] = str(updated_user["_id"])
    return updated_user

@router.get("/workers", response_model=list[UserResponse])
async def search_workers(
    skill: str = None,
    lat: float = None,
    lng: float = None,
    radius: int = 50,
    db=Depends(get_db)
):
    query = {"role": "worker"}
    if skill:
        query["skills.name"] = {"$regex": skill, "$options": "i"}
    
    if lat is not None and lng is not None:
        query["location_geo"] = {
            "$near": {
                "$geometry": {
                    "type": "Point",
                    "coordinates": [lng, lat]
                },
                "$maxDistance": radius * 1000
            }
        }
    
    workers = await db.users.find(query).to_list(100)
    for worker in workers:
        worker["_id"] = str(worker["_id"])
    return workers

@router.post("/forgot-password")
async def forgot_password(email: str, db=Depends(get_db)):
    user = await db.users.find_one({"email": email})
    if not user:

        # Don't reveal if user exists for security, but return success
        return {"message": "If this email exists in Workforce , a reset link has been sent."}
    
    # In a real app, generate a reset token and send an email
    return {"message": "Reset link sent to your email."}

