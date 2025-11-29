import React from 'react';
import { mockStories, currentUser } from '../mockData';

const Stories = () => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide">
        {/* Current User Story */}
        <div className="flex flex-col items-center gap-1 cursor-pointer flex-shrink-0">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 p-[2px]">
              <div className="w-full h-full bg-white rounded-full p-[2px]">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.username}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-white text-xs font-bold">+</span>
            </div>
          </div>
          <span className="text-xs text-gray-900 font-normal max-w-[64px] truncate">Your story</span>
        </div>

        {/* Other Users Stories */}
        {mockStories.map((story) => (
          <div key={story.id} className="flex flex-col items-center gap-1 cursor-pointer flex-shrink-0">
            <div className={`w-16 h-16 rounded-full p-[2px] ${
              story.viewed 
                ? 'bg-gray-300' 
                : 'bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500'
            }`}>
              <div className="w-full h-full bg-white rounded-full p-[2px]">
                <img
                  src={story.userAvatar}
                  alt={story.username}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <span className="text-xs text-gray-900 font-normal max-w-[64px] truncate">{story.username}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stories;