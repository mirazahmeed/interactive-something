'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import gsap from 'gsap';
import RunawayButton from './RunawayButton';
import FloatingHearts from './FloatingHearts';
import { FaDownload, FaPrint } from 'react-icons/fa';
import { downloadCard, printCard } from '@/utils/cardGenerator';

interface FinalProposalProps {
  onYes: () => void;
}

export default function FinalProposal({ onYes }: FinalProposalProps) {
  const [accepted, setAccepted] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Ring entrance animation with GSAP
  useEffect(() => {
    if (ringRef.current) {
      gsap.fromTo(
        ringRef.current,
        { y: 100, opacity: 0, scale: 0.5, rotation: -30 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1.5,
          delay: 0.5,
          ease: 'elastic.out(1, 0.5)',
        }
      );
    }
  }, []);

  const handleYes = () => {
    setAccepted(true);

    // Massive confetti explosion
    const duration = 8000;
    const end = Date.now() + duration;
    const colors = ['#FB6F92', '#FFC2D1', '#FFE5EC', '#ff69b4', '#ff1493', '#FFD700', '#ff6b6b'];

    const frame = () => {
      confetti({
        particleCount: 8,
        angle: 60,
        spread: 100,
        origin: { x: 0, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 8,
        angle: 120,
        spread: 100,
        origin: { x: 1, y: 0.6 },
        colors,
      });
      confetti({
        particleCount: 5,
        angle: 90,
        spread: 160,
        origin: { x: 0.5, y: 0.3 },
        colors,
        gravity: 0.6,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Fireworks effect
    setTimeout(() => {
      for (let i = 0; i < 5; i++) {
        setTimeout(() => {
          confetti({
            particleCount: 100,
            startVelocity: 45,
            spread: 360,
            origin: {
              x: Math.random(),
              y: Math.random() * 0.5,
            },
            colors,
            ticks: 100,
          });
        }, i * 600);
      }
    }, 500);

    // Ring sparkle animation
    if (ringRef.current) {
      gsap.to(ringRef.current, {
        scale: 1.3,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)',
      });
      gsap.to(ringRef.current, {
        scale: 1,
        duration: 0.8,
        delay: 0.5,
        ease: 'elastic.out(1, 0.5)',
      });
    }

    // Background transform with GSAP
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        background: 'linear-gradient(135deg, #FFE5EC 0%, #fff0f5 25%, #FFC2D1 50%, #FFE5EC 75%, #fff0f5 100%)',
        duration: 2,
        ease: 'power2.out',
      });
    }

    onYes();
  };

  const handleDownloadMarryCard = () => {
    downloadCard('marry', { acceptedDate: today }, 'she-said-yes');
  };

  const handlePrintMarryCard = () => {
    printCard('marry', { acceptedDate: today });
  };

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Ambient glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: '800px',
            height: '800px',
            background: accepted
              ? 'radial-gradient(circle, rgba(251, 111, 146, 0.15) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(251, 111, 146, 0.1) 0%, transparent 70%)',
            animation: 'pulseGlow 3s ease-in-out infinite',
          }}
        />

        {/* Animated roses */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [0, i % 2 === 0 ? 10 : -10, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              repeat: Infinity,
              duration: 4 + i * 0.5,
              delay: i * 0.3,
            }}
          >
            🌹
          </motion.div>
        ))}
      </div>

      <FloatingHearts intensity={accepted ? 'celebration' : 'high'} />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        <AnimatePresence mode="wait">
          {!accepted ? (
            /* Proposal Screen */
            <motion.div
              key="proposal"
              className="text-center max-w-2xl w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
            >
              {/* Ring */}
              <div ref={ringRef} className="mb-8 ring-glow inline-block">
                <motion.div
                  className="text-7xl sm:text-8xl md:text-9xl"
                  animate={{
                    y: [0, -10, 0],
                    filter: [
                      'brightness(1) drop-shadow(0 0 10px rgba(255, 215, 0, 0.3))',
                      'brightness(1.3) drop-shadow(0 0 30px rgba(255, 215, 0, 0.7))',
                      'brightness(1) drop-shadow(0 0 10px rgba(255, 215, 0, 0.3))',
                    ],
                  }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                >
                  💍
                </motion.div>
              </div>

              {/* Main Question */}
              <motion.h1
                className="mb-6"
                style={{
                  fontFamily: 'var(--font-playfair)',
                  fontSize: 'clamp(2.2rem, 7vw, 4.5rem)',
                  color: '#4a2033',
                  lineHeight: 1.2,
                }}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
              >
                Will You{' '}
                <span className="text-gradient-pink">Marry Me</span>?
              </motion.h1>

              {/* Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
              >
                <motion.button
                  className="btn-primary text-xl px-14 py-5"
                  onClick={handleYes}
                  whileHover={{
                    scale: 1.08,
                    boxShadow: '0 0 50px rgba(251, 111, 146, 0.6)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(251, 111, 146, 0.3)',
                      '0 0 40px rgba(251, 111, 146, 0.6)',
                      '0 0 20px rgba(251, 111, 146, 0.3)',
                    ],
                  }}
                  transition={{ boxShadow: { repeat: Infinity, duration: 2 } }}
                >
                  YES ❤️
                </motion.button>

                <RunawayButton className="text-lg px-10 py-4">
                  NO 🙈
                </RunawayButton>
              </motion.div>
            </motion.div>
          ) : (
            /* Celebration Screen */
            <motion.div
              key="celebration"
              className="text-center max-w-2xl w-full"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, type: 'spring' }}
            >
              {/* Animated Ring */}
              <motion.div
                className="text-7xl sm:text-8xl md:text-9xl mb-6"
                animate={{
                  scale: [1, 1.15, 1],
                  rotate: [0, 5, -5, 0],
                  filter: [
                    'brightness(1) drop-shadow(0 0 15px rgba(255, 215, 0, 0.4))',
                    'brightness(1.4) drop-shadow(0 0 40px rgba(255, 215, 0, 0.8))',
                    'brightness(1) drop-shadow(0 0 15px rgba(255, 215, 0, 0.4))',
                  ],
                }}
                transition={{ repeat: Infinity, duration: 2.5 }}
              >
                💍
              </motion.div>

              <motion.h1
                className="mb-4"
                style={{
                  fontFamily: 'var(--font-playfair)',
                  fontSize: 'clamp(2.5rem, 8vw, 5rem)',
                  color: '#4a2033',
                  lineHeight: 1.2,
                }}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
              >
                SHE SAID{' '}
                <span className="text-gradient-pink">YES</span> ❤️
              </motion.h1>

              <motion.p
                className="text-xl sm:text-2xl mb-4"
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  color: '#6b3a50',
                  fontStyle: 'italic',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Our forever begins today.
              </motion.p>

              <motion.p
                className="text-lg mb-6"
                style={{
                  fontFamily: 'var(--font-inter)',
                  color: '#FB6F92',
                  fontWeight: 500,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                {today}
              </motion.p>

              {/* Download & Print Marry Card */}
              <motion.div
                className="flex flex-wrap items-center justify-center gap-3 mb-6"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 }}
              >
                <motion.button
                  className="btn-secondary px-6 py-3 text-sm flex items-center gap-2"
                  onClick={handleDownloadMarryCard}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaDownload size={12} /> Download Card 💌
                </motion.button>
                <motion.button
                  className="btn-secondary px-6 py-3 text-sm flex items-center gap-2"
                  onClick={handlePrintMarryCard}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaPrint size={12} /> Print Card 🖨️
                </motion.button>
              </motion.div>

              {/* Decorative Hearts */}
              <motion.div
                className="flex justify-center gap-4 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                {['💕', '💖', '💗', '💘', '💝'].map((heart, i) => (
                  <motion.span
                    key={i}
                    className="text-3xl"
                    animate={{
                      y: [0, -10 - i * 2, 0],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2 + i * 0.3,
                      delay: i * 0.2,
                    }}
                  >
                    {heart}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
