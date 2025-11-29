from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timedelta
from dotenv import load_dotenv
from pathlib import Path
import os

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Collections
users_collection = db.users
posts_collection = db.posts
comments_collection = db.comments
stories_collection = db.stories

async def init_db():
    """Initialize database indexes"""
    # User indexes
    await users_collection.create_index('email', unique=True)
    await users_collection.create_index('username', unique=True)
    
    # Post indexes
    await posts_collection.create_index('userId')
    await posts_collection.create_index('createdAt')
    
    # Comment indexes
    await comments_collection.create_index('postId')
    await comments_collection.create_index('userId')
    
    print("Database indexes created successfully")

def format_post_response(post, current_user_id=None, user_data=None):
    """Format post data for response"""
    from datetime import datetime
    
    # Calculate time ago
    created_at = post.get('createdAt')
    if isinstance(created_at, datetime):
        time_diff = datetime.utcnow() - created_at
        if time_diff.days > 0:
            if time_diff.days == 1:
                timestamp = '1 day ago'
            else:
                timestamp = f'{time_diff.days} days ago'
        elif time_diff.seconds >= 3600:
            hours = time_diff.seconds // 3600
            timestamp = f'{hours} hour{"s" if hours > 1 else ""} ago'
        else:
            minutes = max(1, time_diff.seconds // 60)
            timestamp = f'{minutes} minute{"s" if minutes > 1 else ""} ago'
    else:
        timestamp = 'Recently'
    
    # Check if current user liked the post
    likes_list = post.get('likes', [])
    is_liked = str(current_user_id) in [str(like) for like in likes_list] if current_user_id else False
    
    return {
        'id': str(post['_id']),
        'userId': str(post['userId']),
        'username': user_data.get('username', 'unknown') if user_data else post.get('username', 'unknown'),
        'userAvatar': user_data.get('avatar', '') if user_data else post.get('userAvatar', ''),
        'image': post['image'],
        'caption': post.get('caption', ''),
        'location': post.get('location'),
        'likes': len(likes_list),
        'isLiked': is_liked,
        'comments': [],
        'timestamp': timestamp
    }

def format_user_response(user, current_user_id=None):
    """Format user data for response"""
    followers_list = user.get('followers', [])
    following_list = user.get('following', [])
    
    is_following = False
    if current_user_id:
        is_following = str(current_user_id) in [str(f) for f in followers_list]
    
    return {
        'id': str(user['_id']),
        'email': user['email'],
        'username': user['username'],
        'fullName': user['fullName'],
        'avatar': user.get('avatar', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop'),
        'bio': user.get('bio', ''),
        'followers': len(followers_list),
        'following': len(following_list),
        'posts': 0,  # Will be calculated separately
        'isFollowing': is_following
    }
