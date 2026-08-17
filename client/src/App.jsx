

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LoginBackdrop from './components/LoginBackdrop';
import { Routes, Route, useLocation } from 'react-router-dom';
import Credits from './pages/Credits';
import Community from './pages/Community';
import ChatBox from './components/ChatBox';
import { assets } from './assets/assets';
import './assets/prism.css';
import Loading from './pages/Loading';
import { useAppContext } from './context/AppContext';
import Login from './pages/Login';
import { Toaster } from 'react-hot-toast';

const App = () => {
  const { user, loadingUser } = useAppContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Loading page ya user fetch hone tak loader
  if (pathname === '/loading' || loadingUser) return <Loading />;

  return (
    <>
      {/* Toasts visible globally */}
      <Toaster
        toastOptions={{
          style: {
            background: 'linear-gradient(135deg, #A456F7, #3D81F6)',
            color: '#fff',
            borderRadius: '10px',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#fff', secondary: '#7C3AED' },
          },
          error: {
            style: { background: '#dc2626' },
            iconTheme: { primary: '#fff', secondary: '#dc2626' },
          },
        }}
      />

      {user ? (
        <div className="dark:bg-gradient-to-b from-[#242124] to-[#000000] dark:text-white h-screen flex w-screen">

          {/* Mobile Menu Icon */}
          {!isMenuOpen && (
            <img
              src={assets.menu_icon}
              alt="menu"
              className="absolute top-3 left-3 w-8 h-8 cursor-pointer md:hidden dark:invert z-50"
              onClick={() => setIsMenuOpen(true)}
            />
          )}

          {/* Sidebar */}
          <Sidebar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-y-auto">
            <Routes>
              <Route path="/" element={<ChatBox />} />
              <Route path="/credits" element={<Credits />} />
              <Route path="/community" element={<Community />} />
            </Routes>
          </div>
        </div>
      ) : (
        // Login view — blurred app preview behind a glass login card
        <div className="relative h-screen w-screen overflow-hidden bg-gradient-to-b from-[#242124] to-[#000000]">
          <div className="absolute inset-0 scale-105 opacity-70 pointer-events-none select-none">
            <LoginBackdrop />
          </div>
          <div className="absolute inset-0 bg-black/50 backdrop-blur-md" />

          <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -right-24 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl" />

          <div className="relative h-full w-full flex items-center justify-center p-4">
            <Login />
          </div>
        </div>
      )}
    </>
  );
};

export default App;

