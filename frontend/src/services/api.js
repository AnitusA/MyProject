import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance
const apiClient = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  register: async (data) => {
    const response = await apiClient.post('/auth/register', data);
    return response.data;
  },
  login: async (data) => {
    const response = await apiClient.post('/auth/login', data);
    return response.data;
  },
  getCurrentUser: async () => {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },
};

// Users API
export const usersAPI = {
  getSuggestions: async () => {
    const response = await apiClient.get('/users/suggestions');
    return response.data;
  },
  followUser: async (userId) => {
    const response = await apiClient.post(`/users/${userId}/follow`);
    return response.data;
  },
  unfollowUser: async (userId) => {
    const response = await apiClient.delete(`/users/${userId}/follow`);
    return response.data;
  },
};

// Posts API
export const postsAPI = {
  getFeed: async () => {
    const response = await apiClient.get('/posts/feed');
    return response.data;
  },
  getExplore: async () => {
    const response = await apiClient.get('/posts/explore');
    return response.data;
  },
  createPost: async (formData) => {
    const response = await apiClient.post('/posts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  likePost: async (postId) => {
    const response = await apiClient.post(`/posts/${postId}/like`);
    return response.data;
  },
  unlikePost: async (postId) => {
    const response = await apiClient.delete(`/posts/${postId}/like`);
    return response.data;
  },
};

// Comments API
export const commentsAPI = {
  getComments: async (postId) => {
    const response = await apiClient.get(`/posts/${postId}/comments`);
    return response.data;
  },
  createComment: async (postId, text) => {
    const response = await apiClient.post(`/posts/${postId}/comments`, { text });
    return response.data;
  },
};

// Stories API
export const storiesAPI = {
  getStories: async () => {
    const response = await apiClient.get('/stories');
    return response.data;
  },
};

export default apiClient;
