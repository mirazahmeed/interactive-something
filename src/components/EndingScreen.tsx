'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import FloatingHearts from './FloatingHearts';
import { FaHeart } from 'react-icons/fa';

export default function EndingScreen() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Slow confetti on mount
  useEffect(() => {
    const interval = setInterval(() => {
      confetti({
        particleCount: 2,
        angle: 90,
        spread: 120,
        origin: { x: Math.random(), y: -0.1 },
        colors: ['#FB6F92', '#FFC2D1', '#FFE5EC', '#ff69b4'],
        gravity: 0.3,
        ticks: 300,
        drift: Math.random() * 2 - 1,
      });
    }, 400);

    return () => clearInterval(interval);
  }, []);

  // GSAP fade-in
  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden">
      <FloatingHearts intensity="normal" />

      {/* Ambient glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: '700px',
            height: '700px',
            background: 'radial-gradient(circle, rgba(251, 111, 146, 0.1) 0%, transparent 70%)',
            animation: 'pulseGlow 5s ease-in-out infinite',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        <div className="max-w-2xl w-full text-center">
          {/* Decorative Hearts */}
          <motion.div
            className="flex justify-center gap-3 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {['💕', '💖', '💗'].map((h, i) => (
              <motion.span
                key={i}
                className="text-2xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 2 + i * 0.3, delay: i * 0.2 }}
              >
                {h}
              </motion.span>
            ))}
          </motion.div>

          {/* Main Message */}
          <motion.h1
            className="mb-6"
            style={{
              fontFamily: 'var(--font-playfair)',
              fontSize: 'clamp(1.6rem, 5vw, 3rem)',
              color: '#4a2033',
              lineHeight: 1.4,
            }}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1.2 }}
          >
            Thank you for being the most{' '}
            <span className="text-gradient-pink">beautiful</span>
            {' '}part of my life.
          </motion.h1>

          {/* Divider */}
          <motion.div
            className="w-24 h-px mx-auto my-8"
            style={{
              background: 'linear-gradient(90deg, transparent, #FB6F92, transparent)',
            }}
            initial={{ width: 0 }}
            animate={{ width: '6rem' }}
            transition={{ delay: 1.2, duration: 1 }}
          />

          {/* Subtitle */}
          <motion.p
            className="text-lg sm:text-xl"
            style={{
              fontFamily: 'var(--font-cormorant)',
              color: '#6b3a50',
              fontStyle: 'italic',
              lineHeight: 1.8,
            }}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            No matter where life takes us, my favorite place will always be beside you.
          </motion.p>

          {/* Heart Icon */}
          <motion.div
            className="mt-10"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2, type: 'spring', stiffness: 200 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <FaHeart
                className="mx-auto"
                style={{ color: '#FB6F92', fontSize: '3rem' }}
              />
            </motion.div>
          </motion.div>

          {/* Footer */}
          <motion.p
            className="mt-12 text-sm"
            style={{
              fontFamily: 'var(--font-inter)',
              color: 'rgba(251, 111, 146, 0.6)',
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5 }}
          >
            Made with love 💕
          </motion.p>
        </div>
      </div>
    </div>
  );
}
