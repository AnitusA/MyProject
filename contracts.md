# Instagram Clone - Backend Implementation Contracts

## API Endpoints

### Authentication
- **POST /api/auth/register**
  - Body: `{ email, password, username, fullName }`
  - Response: `{ token, user: { id, email, username, fullName, avatar, bio } }`
  
- **POST /api/auth/login**
  - Body: `{ email, password }`
  - Response: `{ token, user: { id, email, username, fullName, avatar, bio } }`

- **GET /api/auth/me**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ user: { id, email, username, fullName, avatar, bio, followers, following, posts } }`

### Users
- **GET /api/users/:userId**
  - Response: `{ user: { id, username, fullName, avatar, bio, followers, following, posts, isFollowing } }`

- **GET /api/users/suggestions**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ users: [{ id, username, fullName, avatar, isFollowing }] }`

- **POST /api/users/:userId/follow**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ success: true, isFollowing: true }`

- **DELETE /api/users/:userId/follow**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ success: true, isFollowing: false }`

### Posts
- **GET /api/posts/feed**
  - Headers: `Authorization: Bearer <token>`
  - Query: `?page=1&limit=10`
  - Response: `{ posts: [{ id, userId, username, userAvatar, image, caption, likes, isLiked, comments, timestamp, location }] }`

- **GET /api/posts/explore**
  - Headers: `Authorization: Bearer <token>`
  - Query: `?page=1&limit=20`
  - Response: `{ posts: [{ id, image, likes, commentsCount }] }`

- **GET /api/posts/user/:userId**
  - Response: `{ posts: [{ id, image, likes, commentsCount }] }`

- **POST /api/posts**
  - Headers: `Authorization: Bearer <token>`, `Content-Type: multipart/form-data`
  - Body: `FormData { image: File, caption: string, location?: string }`
  - Response: `{ post: { id, userId, username, userAvatar, image, caption, likes, comments, timestamp, location } }`

- **DELETE /api/posts/:postId**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ success: true }`

- **POST /api/posts/:postId/like**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ success: true, likes: number, isLiked: true }`

- **DELETE /api/posts/:postId/like**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ success: true, likes: number, isLiked: false }`

### Comments
- **POST /api/posts/:postId/comments**
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ text: string }`
  - Response: `{ comment: { id, userId, username, avatar, text, timestamp } }`

- **GET /api/posts/:postId/comments**
  - Response: `{ comments: [{ id, userId, username, avatar, text, timestamp }] }`

- **DELETE /api/comments/:commentId**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ success: true }`

### Stories
- **GET /api/stories**
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ stories: [{ id, userId, username, userAvatar, hasStory, viewed }] }`

## MongoDB Models

### User Model
```python
{
  _id: ObjectId,
  email: string (unique),
  password: string (hashed),
  username: string (unique),
  fullName: string,
  avatar: string (default avatar URL),
  bio: string (default: ""),
  followers: [userId],
  following: [userId],
  createdAt: datetime
}
```

### Post Model
```python
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  image: string (file path),
  caption: string,
  location: string,
  likes: [userId],
  createdAt: datetime
}
```

### Comment Model
```python
{
  _id: ObjectId,
  postId: ObjectId (ref: Post),
  userId: ObjectId (ref: User),
  text: string,
  createdAt: datetime
}
```

### Story Model
```python
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  image: string (file path),
  viewedBy: [userId],
  createdAt: datetime,
  expiresAt: datetime (24 hours from creation)
}
```

## Mock Data to Replace

### In mockData.js:
- **mockUsers** → Replace with API call to `/api/users/suggestions`
- **mockPosts** → Replace with API call to `/api/posts/feed`
- **mockStories** → Replace with API call to `/api/stories`
- **currentUser** → Replace with API call to `/api/auth/me`

### In Components:
- **Login.jsx** → Call `/api/auth/login`, store JWT token
- **Register.jsx** → Call `/api/auth/register`, store JWT token
- **Home.jsx** → Fetch posts from `/api/posts/feed`
- **Profile.jsx** → Fetch user data and posts from `/api/auth/me` and `/api/posts/user/:userId`
- **Explore.jsx** → Fetch posts from `/api/posts/explore`
- **Post.jsx** → Like/unlike via `/api/posts/:postId/like`, comments via `/api/posts/:postId/comments`
- **CreatePostModal.jsx** → Upload image via `/api/posts`
- **Suggestions.jsx** → Fetch suggestions from `/api/users/suggestions`, follow/unfollow via `/api/users/:userId/follow`

## Backend Implementation Plan

### Phase 1: Core Setup
1. Install dependencies: `bcryptjs`, `python-jose[cryptography]`, `python-multipart`
2. Create authentication utilities (JWT, password hashing)
3. Create middleware for JWT verification

### Phase 2: Models & Database
1. Create User model with validation
2. Create Post model
3. Create Comment model
4. Create Story model (optional for MVP)

### Phase 3: Authentication APIs
1. Register endpoint with password hashing
2. Login endpoint with JWT generation
3. Get current user endpoint

### Phase 4: User APIs
1. Get user profile
2. Follow/unfollow users
3. Get user suggestions

### Phase 5: Post APIs
1. Create post with image upload (save to `/app/backend/uploads/`)
2. Get feed posts
3. Get explore posts
4. Get user posts
5. Like/unlike posts
6. Delete post

### Phase 6: Comment APIs
1. Create comment
2. Get comments for post
3. Delete comment

### Phase 7: Stories APIs (Optional)
1. Create story
2. Get stories
3. Mark story as viewed

## Frontend Integration Strategy

### 1. Create API Service (`src/services/api.js`)
- Axios instance with base URL and auth interceptor
- Helper functions for all API calls
- Token management

### 2. Create Auth Context (`src/context/AuthContext.jsx`)
- Manage authentication state
- Store JWT token in localStorage
- Provide login/logout/register functions

### 3. Update Components
- Replace mock data imports with API calls
- Add loading states
- Add error handling
- Update forms to handle actual API responses

### 4. File Upload
- Use FormData for image uploads
- Add image preview before upload
- Handle upload progress

## File Storage

- Images stored in: `/app/backend/uploads/posts/` and `/app/backend/uploads/avatars/`
- Served via static file route: `/api/uploads/:filename`
- Default avatars: Use Unsplash API or placeholder images

## Error Handling

- Authentication errors: 401 Unauthorized
- Validation errors: 400 Bad Request
- Not found errors: 404 Not Found
- Server errors: 500 Internal Server Error

## Security

- Passwords hashed with bcrypt
- JWT tokens expire in 7 days
- File upload validation (type, size)
- CORS configured for frontend URL
- SQL injection prevention via Pydantic models
