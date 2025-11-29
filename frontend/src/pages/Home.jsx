import React, { useState, useEffect } from 'react';
import Stories from '../components/Stories';
import Post from '../components/Post';
import Suggestions from '../components/Suggestions';
import { postsAPI } from '../services/api';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const data = await postsAPI.getFeed();
      setPosts(data.posts);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostUpdate = (updatedPost) => {
    setPosts(prevPosts =>
      prevPosts.map(post => post.id === updatedPost.id ? updatedPost : post)
    );
  };

  return (
    <div className="flex-1 flex">
      {/* Main Feed */}
      <div className="flex-1 max-w-[630px] mx-auto pt-8 px-4">
        <Stories />
        
        <div className="pb-20">
          {loading ? (
            <div className="text-center py-10">
              <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading posts...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-600">No posts yet. Follow some users to see posts!</p>
            </div>
          ) : (
            posts.map((post) => (
              <Post key={post.id} post={post} onUpdate={handlePostUpdate} />
            ))
          )}
        </div>
      </div>

      {/* Right Sidebar - Suggestions */}
      <Suggestions />
    </div>
  );
};

export default Home;