'use client';

import { useEffect, useState } from 'react';

interface SparkleParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
}

export default function Sparkles({ count = 20 }: { count?: number }) {
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);

  useEffect(() => {
    const generated: SparkleParticle[] = [];
    for (let i = 0; i < count; i++) {
      generated.push({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 6 + 3,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 5,
      });
    }
    setSparkles(generated);
  }, [count]);

  return (
    <div className="particles-container">
      {sparkles.map((s) => (
        <div
          key={s.id}
          style={{
            position: 'absolute',
            left: s.left,
            top: s.top,
            width: `${s.size}px`,
            height: `${s.size}px`,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(251,111,146,0.6) 50%, transparent 70%)',
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />
      ))}
    </div>
  );
}
