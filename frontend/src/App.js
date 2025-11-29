import React, { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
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

function AppContent() {
  const { isAuthenticated, loading } = useAuth();
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);

  if (loading) {
    return (
      <div className=\"flex items-center justify-center min-h-screen\">
        <div className=\"text-center\">
          <div className=\"w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mx-auto\"></div>
          <p className=\"mt-4 text-gray-600\">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        <Toaster />
      </div>
    );
  }

  return (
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
      />
      
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;