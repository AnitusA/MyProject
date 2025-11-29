import React, { useState } from 'react';
import { mockUsers, currentUser } from '../mockData';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';

const Suggestions = () => {
  const [followStatus, setFollowStatus] = useState(
    mockUsers.reduce((acc, user) => {
      acc[user.id] = user.isFollowing;
      return acc;
    }, {})
  );

  const toggleFollow = (userId) => {
    setFollowStatus(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  return (
    <div className="fixed right-0 top-0 w-80 h-screen p-8 hidden xl:block">
      <div className="mt-8">
        {/* Current User */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Link to="/profile">
              <img
                src={currentUser.avatar}
                alt={currentUser.username}
                className="w-12 h-12 rounded-full object-cover cursor-pointer"
              />
            </Link>
            <div>
              <Link to="/profile">
                <p className="font-semibold text-sm cursor-pointer hover:text-gray-600">
                  {currentUser.username}
                </p>
              </Link>
              <p className="text-gray-500 text-xs">{currentUser.fullName}</p>
            </div>
          </div>
          <button className="text-blue-500 text-xs font-semibold hover:text-blue-700">
            Switch
          </button>
        </div>

        {/* Suggestions Header */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-500 font-semibold text-sm">Suggestions For You</p>
          <button className="text-xs font-semibold hover:text-gray-600">See All</button>
        </div>

        {/* Suggestions List */}
        <div className="space-y-3">
          {mockUsers.slice(0, 5).map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-10 h-10 rounded-full object-cover cursor-pointer"
                />
                <div>
                  <p className="font-semibold text-sm cursor-pointer hover:text-gray-600">
                    {user.username}
                  </p>
                  <p className="text-gray-500 text-xs">Suggested for you</p>
                </div>
              </div>
              <button
                onClick={() => toggleFollow(user.id)}
                className="text-blue-500 text-xs font-semibold hover:text-blue-700"
              >
                {followStatus[user.id] ? 'Following' : 'Follow'}
              </button>
            </div>
          ))}
        </div>

        {/* Footer Links */}
        <div className="mt-8 text-xs text-gray-400 space-y-2">
          <div className="flex flex-wrap gap-2">
            <a href="#" className="hover:underline">About</a>
            <span>•</span>
            <a href="#" className="hover:underline">Help</a>
            <span>•</span>
            <a href="#" className="hover:underline">Press</a>
            <span>•</span>
            <a href="#" className="hover:underline">API</a>
            <span>•</span>
            <a href="#" className="hover:underline">Jobs</a>
            <span>•</span>
            <a href="#" className="hover:underline">Privacy</a>
            <span>•</span>
            <a href="#" className="hover:underline">Terms</a>
          </div>
          <p className="text-gray-400">© 2025 INSTAGRAM CLONE</p>
        </div>
      </div>
    </div>
  );
};

export default Suggestions;