'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaPlus, FaTimes } from 'react-icons/fa';

interface Step4Props {
  onToggle: (food: string) => void;
  onAddCustom: (food: string) => void;
  onContinue: () => void;
  selectedFoods: string[];
  customFoods: string[];
}

const FOOD_OPTIONS = [
  { emoji: '🍣', name: 'Sushi' },
  { emoji: '🍝', name: 'Pasta' },
  { emoji: '🍕', name: 'Pizza' },
  { emoji: '🍛', name: 'Biryani' },
  { emoji: '🍢', name: 'Kebabs' },
  { emoji: '🌮', name: 'Tacos' },
  { emoji: '🍜', name: 'Ramen' },
  { emoji: '🍔', name: 'Burgers' },
  { emoji: '🍰', name: 'Desserts' },
  { emoji: '☕', name: 'Coffee' },
  { emoji: '🍫', name: 'Chocolate' },
  { emoji: '🍦', name: 'Ice Cream' },
];

export default function Step4FoodSelection({
  onToggle,
  onAddCustom,
  onContinue,
  selectedFoods,
  customFoods,
}: Step4Props) {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customDish, setCustomDish] = useState('');

  const handleAddCustomDish = () => {
    const trimmed = customDish.trim();
    if (trimmed && !selectedFoods.includes(trimmed)) {
      onAddCustom(trimmed);
      setCustomDish('');
      setShowCustomInput(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddCustomDish();
    }
  };

  // Combine default + custom foods for display in the grid
  const allFoodOptions = [
    ...FOOD_OPTIONS,
    ...customFoods.map((name) => ({ emoji: '🍽️', name })),
  ];

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[80vh] px-4 py-8"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="glass-card-strong p-6 sm:p-10 max-w-2xl w-full text-center"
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
          What are we <span className="text-gradient-pink">craving</span>?
        </motion.h2>

        <motion.p
          className="mb-8 text-lg"
          style={{ fontFamily: 'var(--font-cormorant)', color: '#6b3a50' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Pick one or more 🍽️
        </motion.p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
          {allFoodOptions.map((food, index) => {
            const isSelected = selectedFoods.includes(food.name);
            const isCustom = customFoods.includes(food.name);
            return (
              <motion.button
                key={food.name}
                className={`relative rounded-2xl p-4 sm:p-5 flex flex-col items-center gap-2 transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? 'border-pink-300 glow-pink'
                    : 'border-white/30 hover:border-pink-200'
                }`}
                style={{
                  background: isSelected
                    ? 'linear-gradient(135deg, #FB6F92, #e85d7f)'
                    : 'rgba(255, 255, 255, 0.4)',
                  backdropFilter: 'blur(10px)',
                }}
                onClick={() => onToggle(food.name)}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: Math.min(0.3 + index * 0.05, 1) }}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <AnimatePresence>
                  {isSelected && (
                    <motion.div
                      className="absolute -top-2 -right-2"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 90 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <FaHeart style={{ color: 'white', fontSize: '14px' }} />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Remove button for custom items */}
                {isCustom && !isSelected && (
                  <div
                    className="absolute -top-2 -right-2 rounded-full w-5 h-5 flex items-center justify-center"
                    style={{ background: 'rgba(251, 111, 146, 0.6)' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggle(food.name);
                    }}
                  >
                    <FaTimes style={{ color: 'white', fontSize: '8px' }} />
                  </div>
                )}

                <motion.span
                  className="text-3xl sm:text-4xl"
                  animate={isSelected ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  {food.emoji}
                </motion.span>

                <span
                  className="text-xs sm:text-sm font-semibold uppercase tracking-wider"
                  style={{
                    color: isSelected ? 'white' : '#4a2033',
                    fontFamily: 'var(--font-inter)',
                  }}
                >
                  {food.name}
                </span>
              </motion.button>
            );
          })}

          {/* Add Custom Dish Button */}
          <AnimatePresence mode="wait">
            {!showCustomInput ? (
              <motion.button
                key="add-btn"
                className="rounded-2xl p-4 sm:p-5 flex flex-col items-center justify-center gap-2 cursor-pointer border border-dashed border-pink-200 hover:border-pink-300 transition-all"
                style={{
                  background: 'rgba(255, 255, 255, 0.25)',
                  backdropFilter: 'blur(10px)',
                }}
                onClick={() => setShowCustomInput(true)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.08, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPlus style={{ color: '#FB6F92', fontSize: '24px' }} />
                <span
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: '#FB6F92', fontFamily: 'var(--font-inter)' }}
                >
                  Add Your Own
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="custom-input"
                className="rounded-2xl p-4 flex flex-col items-center gap-2 border border-pink-200 col-span-2 sm:col-span-1"
                style={{
                  background: 'rgba(255, 255, 255, 0.5)',
                  backdropFilter: 'blur(10px)',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
              >
                <input
                  type="text"
                  value={customDish}
                  onChange={(e) => setCustomDish(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Your dish..."
                  autoFocus
                  className="w-full text-center rounded-xl px-3 py-2 text-sm font-medium"
                  style={{
                    background: 'rgba(255, 255, 255, 0.7)',
                    border: '1px solid rgba(251, 111, 146, 0.3)',
                    color: '#4a2033',
                    fontFamily: 'var(--font-inter)',
                    outline: 'none',
                  }}
                  maxLength={30}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setShowCustomInput(false);
                      setCustomDish('');
                    }}
                    className="px-3 py-1 rounded-full text-xs"
                    style={{ color: '#6b3a50' }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddCustomDish}
                    className="px-4 py-1 rounded-full text-xs font-semibold"
                    style={{
                      background: 'linear-gradient(135deg, #FB6F92, #e85d7f)',
                      color: 'white',
                    }}
                  >
                    Add ✨
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {selectedFoods.length > 0 && (
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <p className="text-sm mb-4" style={{ color: '#FB6F92' }}>
                {selectedFoods.length} item{selectedFoods.length > 1 ? 's' : ''} selected ✨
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
