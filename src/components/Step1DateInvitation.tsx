'use client';

import { motion } from 'framer-motion';
import RunawayButton from './RunawayButton';
import { FaHeart } from 'react-icons/fa';

interface Step1Props {
  onYes: () => void;
  currentUser: string | null;
  onLoginClick: () => void;
  onViewDashboard: () => void;
}

export default function Step1DateInvitation({ onYes, currentUser, onLoginClick, onViewDashboard }: Step1Props) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[80vh] px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="glass-card-strong p-8 sm:p-12 md:p-16 max-w-lg w-full text-center relative overflow-hidden"
        initial={{ y: 40, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.8, type: 'spring', stiffness: 100 }}
      >
        {/* Decorative Hearts */}
        <motion.div
          className="absolute top-4 right-6 text-2xl"
          animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          💕
        </motion.div>
        <motion.div
          className="absolute bottom-4 left-6 text-xl"
          animate={{ y: [0, -6, 0], rotate: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, delay: 0.5 }}
        >
          💖
        </motion.div>

        {/* Heart Icon */}
        <motion.div
          className="mb-6"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <FaHeart className="mx-auto text-5xl sm:text-6xl" style={{ color: '#FB6F92' }} />
        </motion.div>

        {/* Registration Reminder Alert */}
        {!currentUser && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: 'spring' }}
            className="mb-8 p-4 rounded-2xl text-xs sm:text-sm border border-pink-200 text-left bg-white/40 backdrop-blur-md"
            style={{ color: '#6b3a50' }}
          >
            <div className="flex gap-2.5 items-start">
              <span className="text-base">💡</span>
              <div>
                <p className="font-semibold text-pink-600 mb-0.5">Important Memory Setup</p>
                <p className="opacity-95 leading-relaxed">
                  Please log in or register before starting. This ensures all your chosen dates, times, custom foods, and proposal decisions are safely kept forever!
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Heading */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4"
          style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Will you go on a{' '}
          <span className="text-gradient-pink">date</span>
          {' '}with me?
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-base sm:text-lg mb-10 opacity-70"
          style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.25rem', color: '#6b3a50' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          A question worth asking ❤️
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <motion.button
            className="btn-primary text-lg px-12 py-4"
            onClick={onYes}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            YES ❤️
          </motion.button>

          <RunawayButton className="text-lg px-10 py-3">
            NO 🙈
          </RunawayButton>
        </motion.div>

        {/* Login / View Dashboard Section */}
        <motion.div
          className="mt-12 pt-6 border-t border-pink-100/50 flex flex-col items-center justify-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
        >
          {currentUser ? (
            <div className="flex flex-col items-center gap-2">
              <p className="text-xs text-pink-400 font-semibold">
                Logged in as <span className="text-pink-500 font-bold">{currentUser}</span> ✨
              </p>
              <button
                onClick={onViewDashboard}
                className="text-sm font-semibold underline text-pink-500 hover:text-pink-600 transition-colors cursor-pointer"
              >
                View Saved Memories 💌
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="text-xs font-semibold text-pink-400 hover:text-pink-500 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              🔒 View Saved Dates & Proposals
            </button>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
