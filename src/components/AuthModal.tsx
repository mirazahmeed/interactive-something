'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaUser, FaLock, FaHeart, FaTimes } from 'react-icons/fa';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (username: string) => void;
}

export default function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedUser = username.trim().toLowerCase();
    if (!trimmedUser || !password) {
      setError('Please fill in all fields.');
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem('proposal_users') || '{}');

    if (isLogin) {
      const user = storedUsers[trimmedUser];
      if (!user || user.password !== password) {
        setError('Invalid username or password.');
        return;
      }
      onSuccess(user.username); // Use original casing
      onClose();
    } else {
      if (storedUsers[trimmedUser]) {
        setError('Username already exists.');
        return;
      }

      // Create new user
      storedUsers[trimmedUser] = {
        username: username.trim(),
        password: password,
        dateProposal: null,
      };
      localStorage.setItem('proposal_users', JSON.stringify(storedUsers));
      onSuccess(username.trim());
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-card-strong w-full max-w-md p-6 sm:p-8 relative overflow-hidden text-center"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-pink-300 hover:text-pink-500 transition-colors cursor-pointer"
            >
              <FaTimes size={20} />
            </button>

            {/* Heart Header */}
            <motion.div
              className="mb-4 inline-block"
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <FaHeart className="text-4xl text-pink-300 mx-auto" />
            </motion.div>

            <h3
              className="text-2xl font-bold mb-2"
              style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
            >
              {isLogin ? 'Welcome Back' : 'Create a Memory Account'}
            </h3>
            <p
              className="text-sm mb-6 text-pink-400 font-medium"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem' }}
            >
              {isLogin
                ? 'Login to view your saved dates & proposals ❤️'
                : 'Save your proposal website decisions safely ✨'}
            </p>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 text-xs font-semibold text-red-500 bg-red-50 border border-red-200 rounded-xl p-3"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
              {/* Username */}
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300" />
                <input
                  type="text"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm font-medium"
                  style={{
                    background: 'rgba(255, 255, 255, 0.7)',
                    border: '1px solid rgba(251, 111, 146, 0.3)',
                    color: '#4a2033',
                    fontFamily: 'var(--font-inter)',
                    outline: 'none',
                  }}
                />
              </div>

              {/* Password */}
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300" />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl text-sm font-medium"
                  style={{
                    background: 'rgba(255, 255, 255, 0.7)',
                    border: '1px solid rgba(251, 111, 146, 0.3)',
                    color: '#4a2033',
                    fontFamily: 'var(--font-inter)',
                    outline: 'none',
                  }}
                />
              </div>

              <motion.button
                type="submit"
                className="btn-primary mt-2 py-3.5 w-full flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLogin ? 'Login ❤️' : 'Register & Save ✨'}
              </motion.button>
            </form>

            {/* Toggle Login/Signup */}
            <p className="mt-6 text-xs text-pink-400 font-medium">
              {isLogin ? "Don't have an account? " : 'Already have an account? '}
              <button
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }}
                className="underline font-bold text-pink-500 hover:text-pink-600 cursor-pointer ml-1"
              >
                {isLogin ? 'Register now' : 'Login here'}
              </button>
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
