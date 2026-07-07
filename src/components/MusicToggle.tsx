'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { IoMusicalNotesOutline, IoMusicalNotes } from 'react-icons/io5';

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/music.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        /* Autoplay may be blocked */
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      className="music-toggle"
      onClick={toggleMusic}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
      aria-label={isPlaying ? 'Pause music' : 'Play music'}
    >
      {isPlaying ? (
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <IoMusicalNotes size={22} />
        </motion.div>
      ) : (
        <IoMusicalNotesOutline size={22} />
      )}
    </motion.button>
  );
}
