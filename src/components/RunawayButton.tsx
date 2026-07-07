'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface RunawayButtonProps {
  children: React.ReactNode;
  className?: string;
}

export default function RunawayButton({ children, className = '' }: RunawayButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [attempts, setAttempts] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const runAway = useCallback(() => {
    setAttempts((prev) => prev + 1);

    const maxX = window.innerWidth - 160;
    const maxY = window.innerHeight - 80;

    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;

    setPosition({ x: newX, y: newY });
    setScale(Math.max(0.6, 1 - attempts * 0.05));
  }, [attempts]);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseEnter = () => {
      runAway();
    };

    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('touchstart', handleMouseEnter, { passive: true });

    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('touchstart', handleMouseEnter);
    };
  }, [runAway]);

  return (
    <div ref={containerRef} className="relative" style={{ zIndex: 50 }}>
      <motion.button
        ref={buttonRef}
        className={`btn-secondary relative ${className}`}
        animate={{
          x: position.x,
          y: position.y,
          scale,
          rotate: attempts > 3 ? Math.random() * 20 - 10 : 0,
        }}
        transition={{
          type: 'spring',
          stiffness: 400,
          damping: 20,
        }}
        whileTap={{ scale: 0.9 }}
      >
        {children}
        {attempts > 2 && (
          <motion.span
            className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs whitespace-nowrap"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ color: '#FB6F92', fontFamily: 'var(--font-inter)' }}
          >
            {attempts > 5 ? "You can't catch me! 😜" : 'Nope! 😏'}
          </motion.span>
        )}
      </motion.button>
    </div>
  );
}
