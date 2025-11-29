import React from 'react';
import { Home, Search, PlusSquare, Film, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const MobileNav = ({ onCreatePost }) => {
  const location = useLocation();

  const navItems = [
    { icon: Home, path: '/', label: 'Home' },
    { icon: Search, path: '/search', label: 'Search' },
    { icon: PlusSquare, action: 'create', label: 'Create' },
    { icon: Film, path: '/reels', label: 'Reels' },
    { icon: User, path: '/profile', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 lg:hidden">
      <div className="flex items-center justify-around h-12">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          if (item.action === 'create') {
            return (
              <button
                key={item.label}
                onClick={onCreatePost}
                className="flex items-center justify-center w-full h-full"
              >
                <Icon className="w-6 h-6" strokeWidth={2} />
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.path}
              className="flex items-center justify-center w-full h-full"
            >
              <Icon 
                className="w-6 h-6" 
                strokeWidth={isActive ? 2.5 : 2}
                fill={isActive ? 'currentColor' : 'none'}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;