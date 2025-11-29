from fastapi import FastAPI, APIRouter, HTTPException, Depends, File, UploadFile, Form
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from bson import ObjectId
import os
import logging
from pathlib import Path
from typing import Optional
from datetime import datetime
import shutil

from models import (
    UserCreate, UserLogin, AuthResponse, UserResponse, 
    PostCreate, PostResponse, CommentCreate, CommentResponse,
    UserProfile, UserSuggestion, PostExplore
)
from auth_utils import (
    hash_password, verify_password, create_access_token,
    get_current_user, security
)
from database import (
    users_collection, posts_collection, comments_collection,
    init_db, format_post_response, format_user_response
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create uploads directory
UPLOAD_DIR = ROOT_DIR / 'uploads'
UPLOAD_DIR.mkdir(exist_ok=True)
(UPLOAD_DIR / 'posts').mkdir(exist_ok=True)
(UPLOAD_DIR / 'avatars').mkdir(exist_ok=True)

# Create the main app without a prefix
app = FastAPI()

# Mount uploads directory for serving images
app.mount('/uploads', StaticFiles(directory=str(UPLOAD_DIR)), name='uploads')

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# ==================== Authentication Routes ====================

@api_router.post('/auth/register', response_model=AuthResponse)
async def register(user_data: UserCreate):
    """Register a new user"""
    # Check if email already exists
    existing_user = await users_collection.find_one({'email': user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail='Email already registered')
    
    # Check if username already exists
    existing_username = await users_collection.find_one({'username': user_data.username})
    if existing_username:
        raise HTTPException(status_code=400, detail='Username already taken')
    
    # Create user document
    user_doc = {
        'email': user_data.email,
        'password': hash_password(user_data.password),
        'username': user_data.username,
        'fullName': user_data.fullName,
        'avatar': 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop',
        'bio': '',
        'followers': [],
        'following': [],
        'createdAt': datetime.utcnow()
    }
    
    result = await users_collection.insert_one(user_doc)
    user_doc['_id'] = result.inserted_id
    
    # Create JWT token
    token = create_access_token({'sub': str(result.inserted_id)})
    
    # Get posts count
    posts_count = await posts_collection.count_documents({'userId': result.inserted_id})
    
    # Format user response
    user_response = format_user_response(user_doc)
    user_response['posts'] = posts_count
    
    return {'token': token, 'user': user_response}

@api_router.post('/auth/login', response_model=AuthResponse)
async def login(credentials: UserLogin):
    """Login user"""
    # Find user by email
    user = await users_collection.find_one({'email': credentials.email})
    if not user:
        raise HTTPException(status_code=401, detail='Invalid email or password')
    
    # Verify password
    if not verify_password(credentials.password, user['password']):
        raise HTTPException(status_code=401, detail='Invalid email or password')
    
    # Create JWT token
    token = create_access_token({'sub': str(user['_id'])})
    
    # Get posts count
    posts_count = await posts_collection.count_documents({'userId': user['_id']})
    
    # Format user response
    user_response = format_user_response(user)
    user_response['posts'] = posts_count
    
    return {'token': token, 'user': user_response}

@api_router.get('/auth/me', response_model=UserResponse)
async def get_current_user_info(current_user_id: str = Depends(get_current_user)):
    """Get current user information"""
    user = await users_collection.find_one({'_id': ObjectId(current_user_id)})
    if not user:
        raise HTTPException(status_code=404, detail='User not found')
    
    # Get posts count
    posts_count = await posts_collection.count_documents({'userId': user['_id']})
    
    user_response = format_user_response(user)
    user_response['posts'] = posts_count
    
    return user_response

# ==================== User Routes ====================

@api_router.get('/users/suggestions')
async def get_user_suggestions(current_user_id: str = Depends(get_current_user)):
    """Get user suggestions"""
    current_user = await users_collection.find_one({'_id': ObjectId(current_user_id)})
    following_ids = [str(uid) for uid in current_user.get('following', [])]
    
    # Get users not followed by current user
    users = await users_collection.find({
        '_id': {'$ne': ObjectId(current_user_id)}
    }).limit(5).to_list(5)
    
    suggestions = []
    for user in users:
        is_following = str(user['_id']) in following_ids
        suggestions.append({
            'id': str(user['_id']),
            'username': user['username'],
            'fullName': user['fullName'],
            'avatar': user.get('avatar', ''),
            'isFollowing': is_following
        })
    
    return {'users': suggestions}

@api_router.post('/users/{user_id}/follow')
async def follow_user(user_id: str, current_user_id: str = Depends(get_current_user)):
    """Follow a user"""
    if user_id == current_user_id:
        raise HTTPException(status_code=400, detail='Cannot follow yourself')
    
    # Add to current user's following list
    await users_collection.update_one(
        {'_id': ObjectId(current_user_id)},
        {'$addToSet': {'following': ObjectId(user_id)}}
    )
    
    # Add to target user's followers list
    await users_collection.update_one(
        {'_id': ObjectId(user_id)},
        {'$addToSet': {'followers': ObjectId(current_user_id)}}
    )
    
    return {'success': True, 'isFollowing': True}

@api_router.delete('/users/{user_id}/follow')
async def unfollow_user(user_id: str, current_user_id: str = Depends(get_current_user)):
    """Unfollow a user"""
    # Remove from current user's following list
    await users_collection.update_one(
        {'_id': ObjectId(current_user_id)},
        {'$pull': {'following': ObjectId(user_id)}}
    )
    
    # Remove from target user's followers list
    await users_collection.update_one(
        {'_id': ObjectId(user_id)},
        {'$pull': {'followers': ObjectId(current_user_id)}}
    )
    
    return {'success': True, 'isFollowing': False}

# ==================== Post Routes ====================

@api_router.get('/posts/feed')
async def get_feed(current_user_id: str = Depends(get_current_user)):
    """Get posts feed"""
    # Get posts from all users (in real app, would be from followed users)
    posts = await posts_collection.find().sort('createdAt', -1).limit(20).to_list(20)
    
    feed_posts = []
    for post in posts:
        # Get user info
        user = await users_collection.find_one({'_id': post['userId']})
        if user:
            post_data = format_post_response(post, current_user_id, user)
            
            # Get comments
            comments = await comments_collection.find({'postId': post['_id']}).sort('createdAt', 1).to_list(100)
            post_data['comments'] = []
            for comment in comments:
                comment_user = await users_collection.find_one({'_id': comment['userId']})
                if comment_user:
                    post_data['comments'].append({
                        'id': str(comment['_id']),
                        'userId': str(comment['userId']),
                        'username': comment_user['username'],
                        'avatar': comment_user.get('avatar', ''),
                        'text': comment['text']
                    })
            
            feed_posts.append(post_data)
    
    return {'posts': feed_posts}

@api_router.get('/posts/explore')
async def get_explore_posts(current_user_id: str = Depends(get_current_user)):
    """Get explore posts"""
    posts = await posts_collection.find().sort('createdAt', -1).limit(30).to_list(30)
    
    explore_posts = []
    for post in posts:
        comments_count = await comments_collection.count_documents({'postId': post['_id']})
        explore_posts.append({
            'id': str(post['_id']),
            'image': post['image'],
            'likes': len(post.get('likes', [])),
            'commentsCount': comments_count
        })
    
    return {'posts': explore_posts}

@api_router.post('/posts')
async def create_post(
    caption: str = Form(''),
    location: Optional[str] = Form(None),
    image: UploadFile = File(...),
    current_user_id: str = Depends(get_current_user)
):
    """Create a new post"""
    # Validate image
    if not image.content_type.startswith('image/'):
        raise HTTPException(status_code=400, detail='File must be an image')
    
    # Save image
    file_extension = image.filename.split('.')[-1]
    filename = f'{current_user_id}_{datetime.utcnow().timestamp()}.{file_extension}'
    file_path = UPLOAD_DIR / 'posts' / filename
    
    with open(file_path, 'wb') as buffer:
        shutil.copyfileobj(image.file, buffer)
    
    # Create post document
    post_doc = {
        'userId': ObjectId(current_user_id),
        'image': f'/uploads/posts/{filename}',
        'caption': caption,
        'location': location,
        'likes': [],
        'createdAt': datetime.utcnow()
    }
    
    result = await posts_collection.insert_one(post_doc)
    post_doc['_id'] = result.inserted_id
    
    # Get user info
    user = await users_collection.find_one({'_id': ObjectId(current_user_id)})
    
    return {'post': format_post_response(post_doc, current_user_id, user)}

@api_router.post('/posts/{post_id}/like')
async def like_post(post_id: str, current_user_id: str = Depends(get_current_user)):
    """Like a post"""
    result = await posts_collection.update_one(
        {'_id': ObjectId(post_id)},
        {'$addToSet': {'likes': ObjectId(current_user_id)}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail='Post not found')
    
    post = await posts_collection.find_one({'_id': ObjectId(post_id)})
    
    return {
        'success': True,
        'likes': len(post.get('likes', [])),
        'isLiked': True
    }

@api_router.delete('/posts/{post_id}/like')
async def unlike_post(post_id: str, current_user_id: str = Depends(get_current_user)):
    """Unlike a post"""
    result = await posts_collection.update_one(
        {'_id': ObjectId(post_id)},
        {'$pull': {'likes': ObjectId(current_user_id)}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail='Post not found')
    
    post = await posts_collection.find_one({'_id': ObjectId(post_id)})
    
    return {
        'success': True,
        'likes': len(post.get('likes', [])),
        'isLiked': False
    }

# ==================== Comment Routes ====================

@api_router.post('/posts/{post_id}/comments')
async def create_comment(
    post_id: str,
    comment_data: CommentCreate,
    current_user_id: str = Depends(get_current_user)
):
    """Create a comment on a post"""
    # Check if post exists
    post = await posts_collection.find_one({'_id': ObjectId(post_id)})
    if not post:
        raise HTTPException(status_code=404, detail='Post not found')
    
    # Create comment
    comment_doc = {
        'postId': ObjectId(post_id),
        'userId': ObjectId(current_user_id),
        'text': comment_data.text,
        'createdAt': datetime.utcnow()
    }
    
    result = await comments_collection.insert_one(comment_doc)
    
    # Get user info
    user = await users_collection.find_one({'_id': ObjectId(current_user_id)})
    
    return {
        'comment': {
            'id': str(result.inserted_id),
            'userId': current_user_id,
            'username': user['username'],
            'avatar': user.get('avatar', ''),
            'text': comment_data.text,
            'timestamp': 'Just now'
        }
    }

@api_router.get('/posts/{post_id}/comments')
async def get_comments(post_id: str):
    """Get comments for a post"""
    comments = await comments_collection.find({'postId': ObjectId(post_id)}).sort('createdAt', 1).to_list(100)
    
    comment_list = []
    for comment in comments:
        user = await users_collection.find_one({'_id': comment['userId']})
        if user:
            comment_list.append({
                'id': str(comment['_id']),
                'userId': str(comment['userId']),
                'username': user['username'],
                'avatar': user.get('avatar', ''),
                'text': comment['text'],
                'timestamp': 'Recently'
            })
    
    return {'comments': comment_list}

# ==================== Stories Routes ====================

@api_router.get('/stories')
async def get_stories(current_user_id: str = Depends(get_current_user)):
    """Get stories (mock for now)"""
    # Get random users for stories
    users = await users_collection.find({'_id': {'$ne': ObjectId(current_user_id)}}).limit(5).to_list(5)
    
    stories = []
    for user in users:
        stories.append({
            'id': str(user['_id']),
            'userId': str(user['_id']),
            'username': user['username'],
            'userAvatar': user.get('avatar', ''),
            'hasStory': True,
            'viewed': False
        })
    
    return {'stories': stories}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db():
    await init_db()
    logger.info("Instagram Clone API started successfully")