import React from 'react';
import { Home, Search, Compass, Film, MessageCircle, Heart, PlusSquare, User, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = ({ onCreatePost }) => {
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Compass, label: 'Explore', path: '/explore' },
    { icon: Film, label: 'Reels', path: '/reels' },
    { icon: MessageCircle, label: 'Messages', path: '/messages' },
    { icon: Heart, label: 'Notifications', path: '/notifications' },
    { icon: PlusSquare, label: 'Create', action: 'create' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const handleItemClick = (item) => {
    if (item.action === 'create') {
      onCreatePost();
    }
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-gray-200 bg-white z-40 hidden lg:block">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 pb-8">
          <h1 className="text-2xl font-bold tracking-tight">Instagram</h1>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            if (item.action === 'create') {
              return (
                <button
                  key={item.label}
                  onClick={() => handleItemClick(item)}
                  className="w-full flex items-center gap-4 px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 mb-1"
                >
                  <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
                  <span className={`text-base ${isActive ? 'font-semibold' : 'font-normal'}`}>
                    {item.label}
                  </span>
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                to={item.path}
                className="flex items-center gap-4 px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 mb-1"
              >
                <Icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
                <span className={`text-base ${isActive ? 'font-semibold' : 'font-normal'}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Menu */}
        <div className="p-3 border-t border-gray-200">
          <button className="w-full flex items-center gap-4 px-3 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200">
            <Menu className="w-6 h-6" />
            <span className="text-base">More</span>
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;