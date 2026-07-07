'use client';

import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaUtensils, FaHeart, FaDownload, FaPrint, FaSignOutAlt, FaPlus } from 'react-icons/fa';
import { downloadCard, printCard } from '@/utils/cardGenerator';

interface DateProposal {
  date: string;
  time: string;
  foods: string[];
  married: 'YES' | 'NO' | null;
  proposalDate?: string;
}

interface DashboardProps {
  username: string;
  proposalData: DateProposal | null;
  onLogout: () => void;
  onStartNewFlow: () => void;
}

export default function Dashboard({ username, proposalData, onLogout, onStartNewFlow }: DashboardProps) {
  const handleDownloadDateCard = () => {
    if (!proposalData) return;
    downloadCard('date', {
      date: proposalData.date,
      time: proposalData.time,
      foods: proposalData.foods,
    }, `${username}-date-card`);
  };

  const handlePrintDateCard = () => {
    if (!proposalData) return;
    printCard('date', {
      date: proposalData.date,
      time: proposalData.time,
      foods: proposalData.foods,
    });
  };

  const handleDownloadMarryCard = () => {
    if (!proposalData || !proposalData.proposalDate) return;
    downloadCard('marry', { acceptedDate: proposalData.proposalDate }, `${username}-marry-card`);
  };

  const handlePrintMarryCard = () => {
    if (!proposalData || !proposalData.proposalDate) return;
    printCard('marry', { acceptedDate: proposalData.proposalDate });
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[85vh] px-4 py-8"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="w-full max-w-4xl">
        {/* Dashboard Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div className="text-center sm:text-left">
            <h1
              className="text-3xl sm:text-4xl font-bold"
              style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
            >
              Hello, <span className="text-gradient-pink">{username}</span> ❤️
            </h1>
            <p
              className="text-sm mt-1"
              style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.2rem', color: '#6b3a50' }}
            >
              Your saved romantic memories and invitations
            </p>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              className="btn-secondary px-6 py-2.5 text-sm flex items-center gap-2"
              onClick={onLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaSignOutAlt /> Logout
            </motion.button>
          </div>
        </div>

        {/* Dashboard Content */}
        {!proposalData ? (
          <motion.div
            className="glass-card-strong p-8 sm:p-12 text-center max-w-lg mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="mb-6 inline-block"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
            >
              <FaHeart className="text-5xl text-pink-300 mx-auto" />
            </motion.div>
            <h3
              className="text-2xl font-bold mb-3"
              style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}
            >
              No Saved Memory Yet
            </h3>
            <p className="text-sm text-pink-400 mb-8 max-w-xs mx-auto">
              Create a custom romantic proposal flow, confirm your dates, and it will be saved here forever!
            </p>
            <motion.button
              className="btn-primary px-8 py-3.5 flex items-center justify-center gap-2 mx-auto"
              onClick={onStartNewFlow}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaPlus /> Start Romantic Journey
            </motion.button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Date Card Summary */}
            <motion.div
              className="glass-card-strong p-6 sm:p-8 flex flex-col justify-between"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="uppercase text-xs tracking-widest font-semibold text-pink-400"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    💌 Date Invitation
                  </span>
                  <span className="text-xl">✨</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-pink-400">
                      <FaCalendarAlt /> DATE
                    </div>
                    <p className="text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#4a2033' }}>
                      {proposalData.date}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-pink-400">
                      <FaClock /> TIME
                    </div>
                    <p className="text-lg font-medium" style={{ fontFamily: 'var(--font-cormorant)', color: '#6b3a50' }}>
                      {proposalData.time}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-pink-400">
                      <FaUtensils /> CRAVED DISHES
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {proposalData.foods.map((food) => (
                        <span
                          key={food}
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            background: 'rgba(251, 111, 146, 0.1)',
                            color: '#FB6F92',
                            border: '1px solid rgba(251, 111, 146, 0.2)',
                          }}
                        >
                          {food}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-8 pt-6 border-t border-pink-100/50">
                <button
                  className="btn-secondary flex-1 py-2.5 text-xs flex items-center justify-center gap-2"
                  onClick={handleDownloadDateCard}
                >
                  <FaDownload /> Download
                </button>
                <button
                  className="btn-secondary flex-1 py-2.5 text-xs flex items-center justify-center gap-2"
                  onClick={handlePrintDateCard}
                >
                  <FaPrint /> Print
                </button>
              </div>
            </motion.div>

            {/* Marriage Card Summary */}
            <motion.div
              className="glass-card-strong p-6 sm:p-8 flex flex-col justify-between"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="uppercase text-xs tracking-widest font-semibold text-pink-400"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    💍 Marriage Proposal
                  </span>
                  <span className="text-xl">✨</span>
                </div>

                {proposalData.married === 'YES' ? (
                  <div className="space-y-6">
                    <div className="text-center py-4">
                      <motion.div
                        className="text-6xl mb-4"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 2.5 }}
                      >
                        💍
                      </motion.div>
                      <h4
                        className="text-2xl font-bold mb-1 text-gradient-pink"
                        style={{ fontFamily: 'var(--font-playfair)' }}
                      >
                        SHE SAID YES!
                      </h4>
                      <p
                        className="text-sm font-medium"
                        style={{ fontFamily: 'var(--font-cormorant)', color: '#6b3a50', fontSize: '1.1rem' }}
                      >
                        Our forever begins today
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-pink-400">
                        ❤️ ACCEPTED DATE
                      </div>
                      <p className="text-lg font-bold" style={{ fontFamily: 'var(--font-inter)', color: '#4a2033' }}>
                        {proposalData.proposalDate}
                      </p>
                    </div>
                  </div>
                ) : proposalData.married === 'NO' ? (
                  <div className="text-center py-12">
                    <span className="text-5xl mb-4 block">🙈</span>
                    <h4 className="text-xl font-bold mb-2" style={{ color: '#6b3a50' }}>
                      Declined / Playing Hard to Get
                    </h4>
                    <p className="text-xs text-pink-400 max-w-xs mx-auto">
                      Don&apos;t worry, true love takes time. Let&apos;s invite her again when she is ready!
                    </p>
                  </div>
                ) : (
                  <div className="text-center py-12 flex flex-col items-center justify-center h-full">
                    <span className="text-5xl mb-4">✨</span>
                    <h4 className="text-xl font-bold mb-2" style={{ color: '#6b3a50' }}>
                      One More Question...
                    </h4>
                    <p className="text-xs text-pink-400 mb-6 max-w-xs mx-auto">
                      You confirmed the date, but the big proposal question is still waiting!
                    </p>
                    <motion.button
                      className="btn-primary py-2.5 px-6 text-xs flex items-center justify-center gap-2"
                      onClick={onStartNewFlow}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      💍 Go to Proposal
                    </motion.button>
                  </div>
                )}
              </div>

              {proposalData.married === 'YES' && (
                <div className="flex gap-2 mt-8 pt-6 border-t border-pink-100/50">
                  <button
                    className="btn-secondary flex-1 py-2.5 text-xs flex items-center justify-center gap-2"
                    onClick={handleDownloadMarryCard}
                  >
                    <FaDownload /> Download Card
                  </button>
                  <button
                    className="btn-secondary flex-1 py-2.5 text-xs flex items-center justify-center gap-2"
                    onClick={handlePrintMarryCard}
                  >
                    <FaPrint /> Print Card
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
