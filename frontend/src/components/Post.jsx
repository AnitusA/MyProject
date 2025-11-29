import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Smile } from 'lucide-react';
import { Button } from './ui/button';

const Post = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likes, setLikes] = useState(post.likes);
  const [showComments, setShowComments] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(post.comments);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
      setIsLiked(false);
    } else {
      setLikes(likes + 1);
      setIsLiked(true);
    }
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (comment.trim()) {
      const newComment = {
        id: `c${Date.now()}`,
        userId: 'current_user',
        username: 'your_username',
        text: comment,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop'
      };
      setComments([...comments, newComment]);
      setComment('');
    }
  };

  return (
    <article className="bg-white border border-gray-200 rounded-lg mb-6">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <img
            src={post.userAvatar}
            alt={post.username}
            className="w-10 h-10 rounded-full object-cover cursor-pointer"
          />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm cursor-pointer hover:text-gray-600">
                {post.username}
              </span>
              {post.location && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="text-gray-500 text-xs">{post.location}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <button className="text-gray-900 hover:text-gray-600">
          <MoreHorizontal className="w-6 h-6" />
        </button>
      </div>

      {/* Post Image */}
      <div className="w-full aspect-square bg-gray-100">
        <img
          src={post.image}
          alt="Post"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Post Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button onClick={handleLike} className="hover:text-gray-600 transition-colors">
              <Heart
                className={`w-6 h-6 ${isLiked ? 'fill-red-500 text-red-500' : ''}`}
              />
            </button>
            <button onClick={() => setShowComments(!showComments)} className="hover:text-gray-600 transition-colors">
              <MessageCircle className="w-6 h-6" />
            </button>
            <button className="hover:text-gray-600 transition-colors">
              <Send className="w-6 h-6" />
            </button>
          </div>
          <button className="hover:text-gray-600 transition-colors">
            <Bookmark className="w-6 h-6" />
          </button>
        </div>

        {/* Likes Count */}
        <div className="mb-2">
          <span className="font-semibold text-sm">{likes.toLocaleString()} likes</span>
        </div>

        {/* Caption */}
        <div className="mb-2">
          <span className="font-semibold text-sm mr-2">{post.username}</span>
          <span className="text-sm">{post.caption}</span>
        </div>

        {/* View Comments */}
        {comments.length > 0 && (
          <button
            onClick={() => setShowComments(!showComments)}
            className="text-gray-500 text-sm mb-2 hover:text-gray-700"
          >
            View all {comments.length} comments
          </button>
        )}

        {/* Comments Section */}
        {showComments && (
          <div className="mb-2 space-y-2">
            {comments.map((c) => (
              <div key={c.id} className="flex items-start gap-2">
                <img
                  src={c.avatar}
                  alt={c.username}
                  className="w-6 h-6 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <span className="font-semibold text-sm mr-2">{c.username}</span>
                  <span className="text-sm">{c.text}</span>
                </div>
                <button className="text-gray-500 hover:text-gray-700">
                  <Heart className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Timestamp */}
        <div className="text-xs text-gray-500 uppercase mb-3">{post.timestamp}</div>

        {/* Add Comment */}
        <form onSubmit={handleComment} className="border-t border-gray-200 pt-3 flex items-center gap-2">
          <button type="button" className="text-gray-900 hover:text-gray-600">
            <Smile className="w-6 h-6" />
          </button>
          <input
            type="text"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="flex-1 text-sm outline-none bg-transparent"
          />
          {comment && (
            <button
              type="submit"
              className="text-blue-500 font-semibold text-sm hover:text-blue-700"
            >
              Post
            </button>
          )}
        </form>
      </div>
    </article>
  );
};

export default Post;