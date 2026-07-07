'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

interface Step2Props {
  onSelect: (date: string) => void;
  onContinue: () => void;
  selectedDate: string;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function Step2PickDate({ onSelect, onContinue, selectedDate }: Step2Props) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const daysInMonth = useMemo(() => {
    return new Date(currentYear, currentMonth + 1, 0).getDate();
  }, [currentMonth, currentYear]);

  const firstDayOfMonth = useMemo(() => {
    return new Date(currentYear, currentMonth, 1).getDay();
  }, [currentMonth, currentYear]);

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const isBeforeToday = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    const todayNoTime = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return date < todayNoTime;
  };

  const formatDate = (day: number) => {
    return `${MONTHS[currentMonth]} ${day}, ${currentYear}`;
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[80vh] px-4"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="glass-card-strong p-6 sm:p-10 max-w-md w-full text-center"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2"
          style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          When are you <span className="text-gradient-pink">free</span>?
        </motion.h2>

        <motion.p
          className="mb-8 text-lg"
          style={{ fontFamily: 'var(--font-cormorant)', color: '#6b3a50' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Pick a date ✨
        </motion.p>

        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-4 px-2">
          <motion.button
            onClick={handlePrevMonth}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full hover:bg-pink-50 transition-colors"
            style={{ color: '#FB6F92' }}
          >
            <FaChevronLeft />
          </motion.button>
          <AnimatePresence mode="wait">
            <motion.h3
              key={`${currentMonth}-${currentYear}`}
              className="text-lg font-semibold"
              style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {MONTHS[currentMonth]} {currentYear}
            </motion.h3>
          </AnimatePresence>
          <motion.button
            onClick={handleNextMonth}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-full hover:bg-pink-50 transition-colors"
            style={{ color: '#FB6F92' }}
          >
            <FaChevronRight />
          </motion.button>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {DAYS.map((day) => (
            <div
              key={day}
              className="text-xs font-semibold py-1 uppercase tracking-wider"
              style={{ color: '#FB6F92', fontFamily: 'var(--font-inter)' }}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1">
          {/* Empty cells before first day */}
          {Array.from({ length: firstDayOfMonth }, (_, i) => (
            <div key={`empty-${i}`} className="calendar-day" />
          ))}

          {/* Day cells */}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateStr = formatDate(day);
            const isSelected = selectedDate === dateStr;
            const disabled = isBeforeToday(day);
            const isToday =
              day === today.getDate() &&
              currentMonth === today.getMonth() &&
              currentYear === today.getFullYear();

            return (
              <motion.button
                key={day}
                className={`calendar-day ${isSelected ? 'calendar-day-selected' : ''} ${isToday ? 'calendar-day-today' : ''} ${disabled ? 'calendar-day-disabled' : ''}`}
                onClick={() => !disabled && onSelect(dateStr)}
                whileHover={!disabled ? { scale: 1.15 } : {}}
                whileTap={!disabled ? { scale: 0.95 } : {}}
                disabled={disabled}
                style={{ color: isSelected ? 'white' : disabled ? '#ccc' : '#4a2033' }}
              >
                {day}
              </motion.button>
            );
          })}
        </div>

        {/* Selected Date Display */}
        <AnimatePresence>
          {selectedDate && (
            <motion.div
              className="mt-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <p
                className="text-sm mb-4 font-medium"
                style={{ color: '#FB6F92' }}
              >
                ✨ {selectedDate}
              </p>
              <motion.button
                className="btn-primary px-10 py-3"
                onClick={onContinue}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Continue 💕
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
