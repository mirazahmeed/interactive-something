'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { FaCalendarAlt, FaClock, FaUtensils, FaHeart, FaDownload, FaPrint } from 'react-icons/fa';
import { downloadCard, printCard } from '@/utils/cardGenerator';

interface Step5Props {
  selectedDate: string;
  selectedTime: string;
  selectedFoods: string[];
  onContinueToProposal: () => void;
  onSkipProposal: () => void;
}

export default function Step5Confirmation({
  selectedDate,
  selectedTime,
  selectedFoods,
  onContinueToProposal,
  onSkipProposal,
}: Step5Props) {
  useEffect(() => {
    // Fire confetti on mount
    const duration = 3000;
    const end = Date.now() + duration;

    const colors = ['#FB6F92', '#FFC2D1', '#FFE5EC', '#ff69b4', '#ff1493'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const handleAddToCalendar = () => {
    const title = encodeURIComponent('Our Date ❤️');
    const details = encodeURIComponent(`Food: ${selectedFoods.join(', ')}`);
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}`;
    window.open(url, '_blank');
  };

  const handleDownloadDateCard = () => {
    downloadCard('date', {
      date: selectedDate,
      time: selectedTime,
      foods: selectedFoods,
    }, 'our-date-card');
  };

  const handlePrintDateCard = () => {
    printCard('date', {
      date: selectedDate,
      time: selectedTime,
      foods: selectedFoods,
    });
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-8"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Celebration Title */}
      <motion.div
        className="mb-6 text-center"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring' }}
      >
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold"
          style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          It&apos;s a <span className="text-gradient-pink">Date</span> ❤️
        </motion.h1>
      </motion.div>

      {/* Summary Card */}
      <motion.div
        className="glass-card-strong p-6 sm:p-10 max-w-lg w-full text-center"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {/* When Section */}
        <div className="mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaCalendarAlt style={{ color: '#FB6F92' }} />
            <span
              className="uppercase text-xs tracking-widest font-semibold"
              style={{ color: '#FB6F92', fontFamily: 'var(--font-inter)' }}
            >
              When
            </span>
          </div>
          <motion.p
            className="text-xl sm:text-2xl font-bold mb-1"
            style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {selectedDate}
          </motion.p>
          <div className="flex items-center justify-center gap-2">
            <FaClock style={{ color: '#FB6F92', fontSize: '14px' }} />
            <motion.p
              className="text-lg"
              style={{ fontFamily: 'var(--font-cormorant)', color: '#6b3a50' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {selectedTime}
            </motion.p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-16 h-px mx-auto mb-6"
          style={{ background: 'linear-gradient(90deg, transparent, #FB6F92, transparent)' }}
        />

        {/* Food Section */}
        <div className="mb-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <FaUtensils style={{ color: '#FB6F92' }} />
            <span
              className="uppercase text-xs tracking-widest font-semibold"
              style={{ color: '#FB6F92', fontFamily: 'var(--font-inter)' }}
            >
              What We&apos;re Having
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {selectedFoods.map((food, i) => (
              <motion.span
                key={food}
                className="px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: 'rgba(251, 111, 146, 0.1)',
                  color: '#FB6F92',
                  border: '1px solid rgba(251, 111, 146, 0.2)',
                  fontFamily: 'var(--font-inter)',
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.9 + i * 0.1, type: 'spring' }}
              >
                {food}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div
          className="w-16 h-px mx-auto mb-6"
          style={{ background: 'linear-gradient(90deg, transparent, #FB6F92, transparent)' }}
        />

        {/* Quote */}
        <motion.p
          className="text-base sm:text-lg italic mb-6"
          style={{
            fontFamily: 'var(--font-cormorant)',
            color: '#6b3a50',
            lineHeight: 1.6,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <FaHeart className="inline text-xs mb-1 mr-1" style={{ color: '#FB6F92' }} />
          &ldquo;Every great love story has a first chapter. This is ours.&rdquo;
          <FaHeart className="inline text-xs mb-1 ml-1" style={{ color: '#FB6F92' }} />
        </motion.p>

        {/* Download & Print Row */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mb-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
        >
          <motion.button
            className="btn-secondary px-5 py-2 text-sm flex items-center gap-2"
            onClick={handleAddToCalendar}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            📅 Calendar
          </motion.button>
          <motion.button
            className="btn-secondary px-5 py-2 text-sm flex items-center gap-2"
            onClick={handleDownloadDateCard}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaDownload size={12} /> Download Card
          </motion.button>
          <motion.button
            className="btn-secondary px-5 py-2 text-sm flex items-center gap-2"
            onClick={handlePrintDateCard}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaPrint size={12} /> Print Card
          </motion.button>
        </motion.div>

        {/* Divider */}
        <div
          className="w-24 h-px mx-auto mb-6"
          style={{ background: 'linear-gradient(90deg, transparent, #FB6F92, transparent)' }}
        />

        {/* Now or Later Choice for Proposal */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
        >
          <p
            className="text-sm mb-1 font-medium"
            style={{ color: '#6b3a50', fontFamily: 'var(--font-cormorant)', fontSize: '1.1rem' }}
          >
            There&apos;s something special waiting for you... ✨
          </p>
          <p
            className="text-xs mb-5"
            style={{ color: 'rgba(107, 58, 80, 0.6)', fontFamily: 'var(--font-inter)' }}
          >
            Would you like to see it now or save it for later?
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <motion.button
              className="btn-primary px-10 py-3 flex items-center gap-2"
              onClick={onContinueToProposal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              💫 Show Me Now
            </motion.button>
            <motion.button
              className="btn-secondary px-8 py-3 text-sm"
              onClick={onSkipProposal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Maybe Later 🕐
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
