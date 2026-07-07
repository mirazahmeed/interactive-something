'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaMoon, FaStar, FaCloudMoon, FaPlus, FaClock } from 'react-icons/fa';

interface Step3Props {
  onSelect: (time: string) => void;
  onContinue: () => void;
  selectedTime: string;
}

const TIME_OPTIONS = [
  { label: 'Evening', time: '7:00 PM', icon: FaStar, emoji: '🌅' },
  { label: 'Night', time: '8:30 PM', icon: FaMoon, emoji: '🌙' },
  { label: 'Late Night', time: '10:00 PM', icon: FaCloudMoon, emoji: '✨' },
];

export default function Step3PickTime({ onSelect, onContinue, selectedTime }: Step3Props) {
  const [showCustom, setShowCustom] = useState(false);
  const [customHour, setCustomHour] = useState('07');
  const [customMinute, setCustomMinute] = useState('00');
  const [customPeriod, setCustomPeriod] = useState<'AM' | 'PM'>('PM');

  const handleCustomSubmit = () => {
    const timeStr = `${parseInt(customHour)}:${customMinute} ${customPeriod}`;
    onSelect(timeStr);
    setShowCustom(false);
  };

  const isCustomSelected = selectedTime && !TIME_OPTIONS.some((o) => o.time === selectedTime);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[80vh] px-4"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="glass-card-strong p-6 sm:p-10 max-w-xl w-full text-center"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2"
          style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          What <span className="text-gradient-pink">time</span>?
        </motion.h2>

        <motion.p
          className="mb-8 text-lg"
          style={{ fontFamily: 'var(--font-cormorant)', color: '#6b3a50' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Choose your hour 🕐
        </motion.p>

        {/* Preset Time Options */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {TIME_OPTIONS.map((option, index) => {
            const isSelected = selectedTime === option.time;
            return (
              <motion.button
                key={option.time}
                className={`relative rounded-2xl p-6 flex flex-col items-center gap-3 transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? 'border-pink-300 glow-pink'
                    : 'border-white/30 hover:border-pink-200'
                }`}
                style={{
                  background: isSelected
                    ? 'linear-gradient(135deg, #FB6F92, #e85d7f)'
                    : 'rgba(255, 255, 255, 0.4)',
                  backdropFilter: 'blur(10px)',
                  minWidth: '130px',
                }}
                onClick={() => onSelect(option.time)}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 + index * 0.15 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                {isSelected && (
                  <motion.div
                    className="absolute -top-3 -right-3"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    <FaHeart style={{ color: 'white', fontSize: '18px' }} />
                  </motion.div>
                )}

                <span className="text-3xl">{option.emoji}</span>

                <span
                  className="font-semibold text-sm uppercase tracking-wider"
                  style={{
                    color: isSelected ? 'white' : '#4a2033',
                    fontFamily: 'var(--font-inter)',
                  }}
                >
                  {option.label}
                </span>

                <span
                  className="text-lg font-bold"
                  style={{
                    color: isSelected ? 'white' : '#FB6F92',
                    fontFamily: 'var(--font-playfair)',
                  }}
                >
                  {option.time}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Custom Time Section */}
        <motion.div
          className="mt-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {!showCustom ? (
              <motion.button
                key="custom-btn"
                className={`rounded-2xl px-6 py-4 flex items-center justify-center gap-2 mx-auto cursor-pointer border transition-all duration-300 ${
                  isCustomSelected
                    ? 'border-pink-300 glow-pink'
                    : 'border-white/30 hover:border-pink-200'
                }`}
                style={{
                  background: isCustomSelected
                    ? 'linear-gradient(135deg, #FB6F92, #e85d7f)'
                    : 'rgba(255, 255, 255, 0.4)',
                  backdropFilter: 'blur(10px)',
                }}
                onClick={() => setShowCustom(true)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isCustomSelected ? (
                  <>
                    <FaClock style={{ color: 'white', fontSize: '16px' }} />
                    <span
                      className="font-semibold text-sm"
                      style={{ color: 'white', fontFamily: 'var(--font-inter)' }}
                    >
                      Custom: {selectedTime}
                    </span>
                  </>
                ) : (
                  <>
                    <FaPlus style={{ color: '#FB6F92', fontSize: '14px' }} />
                    <span
                      className="font-semibold text-sm"
                      style={{ color: '#FB6F92', fontFamily: 'var(--font-inter)' }}
                    >
                      Pick Your Own Time
                    </span>
                  </>
                )}
              </motion.button>
            ) : (
              <motion.div
                key="custom-form"
                className="rounded-2xl p-5 border border-pink-200 mx-auto max-w-sm"
                style={{
                  background: 'rgba(255, 255, 255, 0.5)',
                  backdropFilter: 'blur(10px)',
                }}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <p
                  className="text-sm font-semibold mb-4 uppercase tracking-wider"
                  style={{ color: '#FB6F92', fontFamily: 'var(--font-inter)' }}
                >
                  ⏰ Set Your Time
                </p>

                <div className="flex items-center justify-center gap-2">
                  {/* Hour */}
                  <select
                    value={customHour}
                    onChange={(e) => setCustomHour(e.target.value)}
                    className="rounded-xl px-3 py-2 text-center font-semibold text-lg appearance-none cursor-pointer"
                    style={{
                      background: 'rgba(255, 255, 255, 0.7)',
                      border: '1px solid rgba(251, 111, 146, 0.3)',
                      color: '#4a2033',
                      fontFamily: 'var(--font-playfair)',
                      outline: 'none',
                      minWidth: '65px',
                    }}
                  >
                    {Array.from({ length: 12 }, (_, i) => {
                      const h = String(i + 1).padStart(2, '0');
                      return (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      );
                    })}
                  </select>

                  <span
                    className="text-2xl font-bold"
                    style={{ color: '#FB6F92' }}
                  >
                    :
                  </span>

                  {/* Minute */}
                  <select
                    value={customMinute}
                    onChange={(e) => setCustomMinute(e.target.value)}
                    className="rounded-xl px-3 py-2 text-center font-semibold text-lg appearance-none cursor-pointer"
                    style={{
                      background: 'rgba(255, 255, 255, 0.7)',
                      border: '1px solid rgba(251, 111, 146, 0.3)',
                      color: '#4a2033',
                      fontFamily: 'var(--font-playfair)',
                      outline: 'none',
                      minWidth: '65px',
                    }}
                  >
                    {['00', '15', '30', '45'].map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>

                  {/* AM/PM */}
                  <div className="flex rounded-xl overflow-hidden border" style={{ borderColor: 'rgba(251, 111, 146, 0.3)' }}>
                    {(['AM', 'PM'] as const).map((p) => (
                      <button
                        key={p}
                        onClick={() => setCustomPeriod(p)}
                        className="px-3 py-2 text-sm font-semibold transition-all duration-200"
                        style={{
                          background:
                            customPeriod === p
                              ? 'linear-gradient(135deg, #FB6F92, #e85d7f)'
                              : 'rgba(255, 255, 255, 0.7)',
                          color: customPeriod === p ? 'white' : '#4a2033',
                          fontFamily: 'var(--font-inter)',
                        }}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 mt-4 justify-center">
                  <button
                    onClick={() => setShowCustom(false)}
                    className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                    style={{
                      background: 'rgba(255, 255, 255, 0.5)',
                      color: '#6b3a50',
                      border: '1px solid rgba(251, 111, 146, 0.2)',
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCustomSubmit}
                    className="px-6 py-2 rounded-full text-sm font-semibold transition-all"
                    style={{
                      background: 'linear-gradient(135deg, #FB6F92, #e85d7f)',
                      color: 'white',
                      border: 'none',
                    }}
                  >
                    Set Time ✨
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Continue Button */}
        {selectedTime && (
          <motion.div
            className="mt-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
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
      </motion.div>
    </motion.div>
  );
}
