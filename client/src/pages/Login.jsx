
import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

const MailIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const LockIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a20.3 20.3 0 0 1 4.22-5.06M9.9 4.24A10.4 10.4 0 0 1 12 4c7 0 11 7 11 7a20.3 20.3 0 0 1-2.16 3.19M14.12 14.12a3 3 0 1 1-4.24-4.24" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M1 1l22 22" />
  </svg>
);

const Login = () => {
  const [state, setState] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const googleButtonRef = useRef(null);
  const { axios, setToken, theme } = useAppContext();

  const handleGoogleCredential = async (response) => {
    try {
      const { data } = await axios.post('/api/user/google-login', {
        credential: response.credential,
      });

      if (data.success) {
        setToken(data.token);
        localStorage.setItem('token', data.token);
        toast.success('Login successful');
      } else {
        toast.error(data.message || 'Google login failed');
      }
    } catch (error) {
      toast.error(error.message || 'Google login failed');
    }
  };

  useEffect(() => {
    const initializeGoogleButton = () => {
      if (!window.google || !googleButtonRef.current) return;
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleGoogleCredential,
      });
      window.google.accounts.id.renderButton(googleButtonRef.current, {
        theme: 'outline',
        size: 'large',
        width: 320,
      });
    };

    if (window.google) {
      initializeGoogleButton();
    } else {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.onload = initializeGoogleButton;
      document.body.appendChild(script);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = state === 'login' ? '/api/user/login' : '/api/user/register';

    setLoading(true);
    try {
      const { data } = await axios.post(url, { name, email, password });

      if (data.success) {
        setToken(data.token);
        localStorage.setItem('token', data.token);
        toast.success(state === 'login' ? 'Login successful' : 'Account created');
      } else {
        toast.error(data.message || 'Something went wrong');
      }
    } catch (error) {
      toast.error(error.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 m-auto items-center p-8 py-10 w-80 sm:w-[384px] text-gray-500 dark:text-[#B1A6C0] rounded-2xl shadow-2xl shadow-purple-950/40 border border-white/40 dark:border-white/10 bg-white/95 dark:bg-[#1B1224]/90 backdrop-blur-xl animate-[fadeSlideUp_0.4s_ease-out]">
      <div className="w-full flex flex-col items-center gap-2 mb-1">
        <img
          src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark}
          alt="QuickGPT"
          className="w-36"
        />
        <p className="text-sm text-gray-400 dark:text-[#B1A6C0]">
          {state === 'login' ? 'Welcome back! Please login to continue.' : 'Create an account to get started.'}
        </p>
      </div>

      <div ref={googleButtonRef} className="w-full flex justify-center" />

      <div className="flex items-center gap-3 w-full text-xs text-gray-400 dark:text-[#B1A6C0]">
        <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
        OR
        <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
      </div>

      <form key={state} onSubmit={handleSubmit} className="flex flex-col gap-4 w-full items-start">

      {state === 'register' && (
        <div className="w-full">
          <p className="text-sm mb-1">Name</p>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-[#B1A6C0]">
              <UserIcon />
            </span>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="type here"
              className="border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 rounded-lg w-full py-2.5 pl-9 pr-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all"
              type="text"
              required
            />
          </div>
        </div>
      )}

      <div className="w-full">
        <p className="text-sm mb-1">Email</p>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-[#B1A6C0]">
            <MailIcon />
          </span>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="type here"
            className="border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 rounded-lg w-full py-2.5 pl-9 pr-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all"
            type="email"
            required
          />
        </div>
      </div>

      <div className="w-full">
        <p className="text-sm mb-1">Password</p>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-[#B1A6C0]">
            <LockIcon />
          </span>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="type here"
            className="border border-gray-200 dark:border-white/15 bg-white dark:bg-white/5 rounded-lg w-full py-2.5 pl-9 pr-9 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all"
            type={showPassword ? 'text' : 'password'}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-[#B1A6C0] hover:text-purple-600 dark:hover:text-purple-300 transition-colors cursor-pointer"
            tabIndex={-1}
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
      </div>

      {state === 'register' ? (
        <p className="text-sm">
          Already have an account?{' '}
          <span
            onClick={() => setState('login')}
            className="text-purple-700 dark:text-purple-300 font-medium cursor-pointer hover:underline"
          >
            click here
          </span>
        </p>
      ) : (
        <p className="text-sm">
          Create an account?{' '}
          <span
            onClick={() => setState('register')}
            className="text-purple-700 dark:text-purple-300 font-medium cursor-pointer hover:underline"
          >
            click here
          </span>
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="bg-gradient-to-r from-[#A456F7] to-[#3D81F6] hover:opacity-90 disabled:opacity-70 transition-all text-white w-full py-2.5 rounded-lg cursor-pointer flex items-center justify-center gap-2 mt-1"
      >
        {loading && (
          <span className="w-4 h-4 border-2 border-white/70 border-t-transparent rounded-full animate-spin" />
        )}
        {state === 'register' ? 'Create Account' : 'Login'}
      </button>
      </form>
    </div>
  );
};

export default Login;
