'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

interface Step6Props {
  onContinue: () => void;
}

const REVEAL_LINES = [
  'I have something else to ask...',
  'Something important.',
  'Something from my heart.',
  "Something I've been wanting to ask for a long time.",
  'Since you already said yes to the date...',
];

export default function Step6EmotionalReveal({ onContinue }: Step6Props) {
  const [currentLine, setCurrentLine] = useState(0);
  const [showFinalLine, setShowFinalLine] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  // Sequential text reveal
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    REVEAL_LINES.forEach((_, index) => {
      timers.push(
        setTimeout(() => {
          setCurrentLine(index + 1);
        }, (index + 1) * 2200)
      );
    });

    // Show final line
    timers.push(
      setTimeout(() => {
        setShowFinalLine(true);
      }, (REVEAL_LINES.length + 1) * 2200)
    );

    // Show button
    timers.push(
      setTimeout(() => {
        setShowButton(true);
      }, (REVEAL_LINES.length + 2) * 2200)
    );

    return () => timers.forEach(clearTimeout);
  }, []);

  // GSAP background darkening effect
  useEffect(() => {
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        backgroundColor: 'rgba(26, 10, 16, 0.85)',
        duration: 8,
        ease: 'power2.inOut',
      });
    }
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen">
      {/* Darkening overlay */}
      <motion.div
        ref={bgRef}
        className="fixed inset-0 z-0"
        initial={{ backgroundColor: 'rgba(26, 10, 16, 0)' }}
      />

      {/* Ambient glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(251, 111, 146, 0.08) 0%, transparent 70%)',
            animation: 'pulseGlow 4s ease-in-out infinite',
          }}
        />
      </div>

      {/* Slow particles */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              borderRadius: '50%',
              background: 'rgba(251, 111, 146, 0.4)',
              animation: `twinkle ${Math.random() * 6 + 4}s ease-in-out ${Math.random() * 3}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12">
        <div className="max-w-2xl w-full text-center">
          <AnimatePresence mode="wait">
            {REVEAL_LINES.map(
              (line, index) =>
                currentLine > index && (
                  <motion.p
                    key={index}
                    className="mb-8"
                    style={{
                      fontFamily: 'var(--font-cormorant)',
                      fontSize: index === REVEAL_LINES.length - 1 ? '1.5rem' : '1.35rem',
                      color: 'rgba(255, 196, 209, 0.9)',
                      lineHeight: 1.8,
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  >
                    {line}
                  </motion.p>
                )
            )}
          </AnimatePresence>

          {/* Final Line - Larger */}
          <AnimatePresence>
            {showFinalLine && (
              <motion.h1
                className="mt-8 mb-12"
                style={{
                  fontFamily: 'var(--font-playfair)',
                  fontSize: 'clamp(1.8rem, 5vw, 3rem)',
                  color: '#FFC2D1',
                  lineHeight: 1.3,
                }}
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              >
                There&apos;s one more question...
              </motion.h1>
            )}
          </AnimatePresence>

          {/* Continue Button */}
          <AnimatePresence>
            {showButton && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <motion.button
                  className="px-12 py-4 rounded-full text-lg font-semibold"
                  style={{
                    background: 'linear-gradient(135deg, #FB6F92, #e85d7f)',
                    color: 'white',
                    fontFamily: 'var(--font-inter)',
                    boxShadow: '0 0 30px rgba(251, 111, 146, 0.4)',
                    border: 'none',
                  }}
                  onClick={onContinue}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 0 50px rgba(251, 111, 146, 0.6)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(251, 111, 146, 0.3)',
                      '0 0 40px rgba(251, 111, 146, 0.5)',
                      '0 0 20px rgba(251, 111, 146, 0.3)',
                    ],
                  }}
                  transition={{
                    boxShadow: { repeat: Infinity, duration: 2 },
                  }}
                >
                  Continue 💫
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
