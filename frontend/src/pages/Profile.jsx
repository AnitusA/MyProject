import React, { useState } from 'react';
import { Settings, Grid, Bookmark, UserCircle } from 'lucide-react';
import { currentUser, mockPosts } from '../mockData';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const userPosts = mockPosts.slice(0, 9); // Mock user posts

  return (
    <div className="flex-1 pt-8 px-4 lg:px-20">
      {/* Profile Header */}
      <div className="max-w-4xl mx-auto mb-11">
        <div className="flex gap-8 md:gap-20 items-start">
          {/* Profile Picture */}
          <div className="flex-shrink-0">
            <img
              src={currentUser.avatar}
              alt={currentUser.username}
              className="w-20 h-20 md:w-36 md:h-36 rounded-full object-cover"
            />
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            {/* Username and Actions */}
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-xl font-normal">{currentUser.username}</h2>
              <Button variant="secondary" size="sm" className="font-semibold">
                Edit profile
              </Button>
              <Button variant="secondary" size="sm" className="font-semibold">
                View archive
              </Button>
              <button className="text-gray-900 hover:text-gray-600">
                <Settings className="w-6 h-6" />
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mb-6">
              <div>
                <span className="font-semibold mr-1">{currentUser.posts}</span>
                <span className="text-gray-900">posts</span>
              </div>
              <button className="hover:text-gray-600">
                <span className="font-semibold mr-1">{currentUser.followers.toLocaleString()}</span>
                <span className="text-gray-900">followers</span>
              </button>
              <button className="hover:text-gray-600">
                <span className="font-semibold mr-1">{currentUser.following.toLocaleString()}</span>
                <span className="text-gray-900">following</span>
              </button>
            </div>

            {/* Bio */}
            <div>
              <p className="font-semibold">{currentUser.fullName}</p>
              <p className="text-sm whitespace-pre-line">{currentUser.bio}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="posts" className="w-full">
            <TabsList className="w-full justify-center bg-transparent h-auto p-0 border-0">
              <TabsTrigger
                value="posts"
                className="flex items-center gap-2 px-4 py-4 data-[state=active]:border-t data-[state=active]:border-black -mt-[1px] rounded-none bg-transparent"
              >
                <Grid className="w-3 h-3" />
                <span className="text-xs font-semibold tracking-wider">POSTS</span>
              </TabsTrigger>
              <TabsTrigger
                value="saved"
                className="flex items-center gap-2 px-4 py-4 data-[state=active]:border-t data-[state=active]:border-black -mt-[1px] rounded-none bg-transparent"
              >
                <Bookmark className="w-3 h-3" />
                <span className="text-xs font-semibold tracking-wider">SAVED</span>
              </TabsTrigger>
              <TabsTrigger
                value="tagged"
                className="flex items-center gap-2 px-4 py-4 data-[state=active]:border-t data-[state=active]:border-black -mt-[1px] rounded-none bg-transparent"
              >
                <UserCircle className="w-3 h-3" />
                <span className="text-xs font-semibold tracking-wider">TAGGED</span>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="posts" className="mt-8">
              <div className="grid grid-cols-3 gap-1 md:gap-7">
                {userPosts.map((post) => (
                  <div
                    key={post.id}
                    className="aspect-square bg-gray-100 cursor-pointer relative group overflow-hidden"
                  >
                    <img
                      src={post.image}
                      alt="Post"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="flex gap-6 text-white">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{post.likes}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{post.comments.length}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="saved" className="mt-8">
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <Bookmark className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-xl font-light">No saved posts yet</p>
                <p className="text-sm text-gray-500 mt-2">Save posts to see them here</p>
              </div>
            </TabsContent>

            <TabsContent value="tagged" className="mt-8">
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <UserCircle className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-xl font-light">No tagged posts yet</p>
                <p className="text-sm text-gray-500 mt-2">When people tag you in photos, they'll appear here</p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Profile;