'use client';

import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export default function FloatingHearts({ intensity = 'normal' }: { intensity?: 'low' | 'normal' | 'high' | 'celebration' }) {
  const [hearts, setHearts] = useState<Heart[]>([]);

  const heartCount = {
    low: 8,
    normal: 15,
    high: 25,
    celebration: 40,
  }[intensity];

  useEffect(() => {
    const generated: Heart[] = [];
    for (let i = 0; i < heartCount; i++) {
      generated.push({
        id: i,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 20 + 10,
        duration: Math.random() * 8 + 6,
        delay: Math.random() * 10,
        opacity: Math.random() * 0.5 + 0.2,
      });
    }
    setHearts(generated);
  }, [heartCount]);

  return (
    <div className="particles-container">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          style={{
            position: 'absolute',
            left: heart.left,
            bottom: '-20px',
            fontSize: `${heart.size}px`,
            animation: `floatHeart ${heart.duration}s ease-in-out ${heart.delay}s infinite`,
            opacity: heart.opacity,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
