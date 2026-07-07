'use client';

import { motion } from 'framer-motion';

interface ProgressIndicatorProps {
  totalSteps: number;
  currentStep: number;
}

export default function ProgressIndicator({ totalSteps, currentStep }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center justify-center gap-3 py-6">
      {Array.from({ length: totalSteps }, (_, i) => (
        <motion.div
          key={i}
          className={`progress-dot ${i < currentStep ? 'progress-dot-active' : 'progress-dot-inactive'}`}
          initial={{ scale: 0 }}
          animate={{
            scale: 1,
            ...(i === currentStep - 1
              ? { boxShadow: '0 0 15px rgba(251, 111, 146, 0.6)' }
              : {}),
          }}
          transition={{
            delay: i * 0.1,
            type: 'spring',
            stiffness: 300,
          }}
        />
      ))}
    </div>
  );
}
