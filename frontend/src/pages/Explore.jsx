import React from 'react';
import { mockPosts } from '../mockData';
import { Heart, MessageCircle } from 'lucide-react';

const Explore = () => {
  // Create a grid of posts with varying sizes for Instagram explore layout
  const explorePosts = [...mockPosts, ...mockPosts, ...mockPosts].slice(0, 20);

  return (
    <div className="flex-1 pt-8 px-4 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-3 gap-1 md:gap-7">
          {explorePosts.map((post, index) => {
            // Make some posts larger for visual interest
            const isLarge = index % 7 === 0;
            
            return (
              <div
                key={`${post.id}-${index}`}
                className={`${
                  isLarge ? 'col-span-2 row-span-2' : ''
                } aspect-square bg-gray-100 cursor-pointer relative group overflow-hidden`}
              >
                <img
                  src={post.image}
                  alt="Explore post"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex gap-6 text-white">
                    <div className="flex items-center gap-2">
                      <Heart className="w-6 h-6 fill-white" />
                      <span className="font-semibold text-lg">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-6 h-6 fill-white" />
                      <span className="font-semibold text-lg">{post.comments.length}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Explore;