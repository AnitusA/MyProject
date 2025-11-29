import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const MobileHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40 lg:hidden">
      <div className="flex items-center justify-between px-4 h-14">
        <Link to="/">
          <h1 className="text-2xl font-bold tracking-tight">Instagram</h1>
        </Link>
        <div className="flex items-center gap-4">
          <button className="text-gray-900 hover:text-gray-600">
            <Heart className="w-6 h-6" />
          </button>
          <Link to="/messages" className="text-gray-900 hover:text-gray-600">
            <MessageCircle className="w-6 h-6" />
          </Link>
        </div>
      </div>
    </header>
  );
};

export default MobileHeader;