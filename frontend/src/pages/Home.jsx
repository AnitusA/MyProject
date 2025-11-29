import React, { useState } from 'react';
import Stories from '../components/Stories';
import Post from '../components/Post';
import Suggestions from '../components/Suggestions';
import { mockPosts } from '../mockData';

const Home = () => {
  return (
    <div className="flex-1 flex">
      {/* Main Feed */}
      <div className="flex-1 max-w-[630px] mx-auto pt-8 px-4">
        <Stories />
        
        <div className="pb-20">
          {mockPosts.map((post) => (
            <Post key={post.id} post={post} />
          ))}
        </div>
      </div>

      {/* Right Sidebar - Suggestions */}
      <Suggestions />
    </div>
  );
};

export default Home;