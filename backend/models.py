from pydantic import BaseModel, Field, EmailStr, validator
from typing import List, Optional
from datetime import datetime
import uuid

# User Models
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    username: str
    fullName: str

    @validator('password')
    def password_min_length(cls, v):
        if len(v) < 6:
            raise ValueError('Password must be at least 6 characters')
        return v

    @validator('username')
    def username_validation(cls, v):
        if len(v) < 3:
            raise ValueError('Username must be at least 3 characters')
        if not v.replace('_', '').isalnum():
            raise ValueError('Username can only contain letters, numbers, and underscores')
        return v

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    email: str
    username: str
    fullName: str
    avatar: str
    bio: str
    followers: int
    following: int
    posts: int

class UserProfile(BaseModel):
    id: str
    username: str
    fullName: str
    avatar: str
    bio: str
    followers: int
    following: int
    posts: int
    isFollowing: bool = False

class UserSuggestion(BaseModel):
    id: str
    username: str
    fullName: str
    avatar: str
    isFollowing: bool = False

# Post Models
class PostCreate(BaseModel):
    caption: str = ''
    location: Optional[str] = None

class PostResponse(BaseModel):
    id: str
    userId: str
    username: str
    userAvatar: str
    image: str
    caption: str
    location: Optional[str] = None
    likes: int
    isLiked: bool = False
    comments: List[dict] = []
    timestamp: str

class PostExplore(BaseModel):
    id: str
    image: str
    likes: int
    commentsCount: int

# Comment Models
class CommentCreate(BaseModel):
    text: str

class CommentResponse(BaseModel):
    id: str
    userId: str
    username: str
    avatar: str
    text: str
    timestamp: str

# Auth Response
class AuthResponse(BaseModel):
    token: str
    user: UserResponse
