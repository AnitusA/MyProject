import React, { useState, useEffect } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MobileNav from './components/MobileNav';
import MobileHeader from './components/MobileHeader';
import CreatePostModal from './components/CreatePostModal';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Explore from './pages/Explore';
import Login from './pages/Login';
import Register from './pages/Register';
import { Toaster } from './components/ui/toaster';
import { toast } from './hooks/use-toast';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const user = localStorage.getItem('user');
    if (user) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  const handleLogin = (user) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    toast({
      title: 'Welcome back!',
      description: 'You have successfully logged in.',
    });
  };

  const handleRegister = (user) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    toast({
      title: 'Account created!',
      description: 'Welcome to Instagram!',
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('user');
  };

  const handleCreatePost = (postData) => {
    // This will be replaced with actual API call
    console.log('Creating post:', postData);
    toast({
      title: 'Post created!',
      description: 'Your post has been shared successfully.',
    });
  };

  if (!isAuthenticated) {
    return (
      <BrowserRouter>
        <div className="App">
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onRegister={handleRegister} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
          <Toaster />
        </div>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <div className="App bg-gray-50 min-h-screen">
        <Sidebar onCreatePost={() => setIsCreatePostOpen(true)} />
        <MobileHeader />
        
        <main className="lg:ml-64 min-h-screen pt-14 lg:pt-0 pb-12 lg:pb-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/search" element={<Explore />} />
            <Route path="/reels" element={<Home />} />
            <Route path="/messages" element={<Home />} />
            <Route path="/notifications" element={<Home />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <MobileNav onCreatePost={() => setIsCreatePostOpen(true)} />
        
        <CreatePostModal
          isOpen={isCreatePostOpen}
          onClose={() => setIsCreatePostOpen(false)}
          onCreatePost={handleCreatePost}
        />
        
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;