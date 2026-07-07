'use client';

import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import FloatingHearts from '@/components/FloatingHearts';
import Sparkles from '@/components/Sparkles';
import ProgressIndicator from '@/components/ProgressIndicator';
import MusicToggle from '@/components/MusicToggle';
import Step1DateInvitation from '@/components/Step1DateInvitation';
import Step2PickDate from '@/components/Step2PickDate';
import Step3PickTime from '@/components/Step3PickTime';
import Step4FoodSelection from '@/components/Step4FoodSelection';
import Step5Confirmation from '@/components/Step5Confirmation';
import Step6EmotionalReveal from '@/components/Step6EmotionalReveal';
import FinalProposal from '@/components/FinalProposal';
import EndingScreen from '@/components/EndingScreen';
import AuthModal from '@/components/AuthModal';
import Dashboard from '@/components/Dashboard';

type Step = 1 | 2 | 3 | 4 | 5 | 6 | 'proposal' | 'ending' | 'dashboard';

export default function Home() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedFoods, setSelectedFoods] = useState<string[]>([]);
  const [customFoods, setCustomFoods] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Authentication State
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authRedirectAction, setAuthRedirectAction] = useState<'dashboard' | 'save_date' | null>(null);

  useEffect(() => {
    setIsMounted(true);
    // Check if user is logged in
    const storedUser = localStorage.getItem('proposal_current_user');
    if (storedUser) {
      setCurrentUser(storedUser);
    }
  }, []);

  const goToStep = useCallback((step: Step) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleFood = useCallback((food: string) => {
    setSelectedFoods((prev) =>
      prev.includes(food) ? prev.filter((f) => f !== food) : [...prev, food]
    );
  }, []);

  const addCustomFood = useCallback((food: string) => {
    setCustomFoods((prev) => [...prev, food]);
    setSelectedFoods((prev) => [...prev, food]);
  }, []);

  // Save date proposal data helper
  const saveDateData = useCallback((user: string, date: string, time: string, foods: string[]) => {
    const storedUsers = JSON.parse(localStorage.getItem('proposal_users') || '{}');
    const trimmedUser = user.toLowerCase();
    if (storedUsers[trimmedUser]) {
      storedUsers[trimmedUser].dateProposal = {
        date,
        time,
        foods,
        married: storedUsers[trimmedUser].dateProposal?.married || null,
        proposalDate: storedUsers[trimmedUser].dateProposal?.proposalDate || null,
      };
      localStorage.setItem('proposal_users', JSON.stringify(storedUsers));
    }
  }, []);

  // Update proposal selection (YES / NO)
  const saveProposalData = useCallback((user: string, isYes: boolean) => {
    const storedUsers = JSON.parse(localStorage.getItem('proposal_users') || '{}');
    const trimmedUser = user.toLowerCase();
    if (storedUsers[trimmedUser] && storedUsers[trimmedUser].dateProposal) {
      storedUsers[trimmedUser].dateProposal = {
        ...storedUsers[trimmedUser].dateProposal,
        married: isYes ? 'YES' : 'NO',
        proposalDate: new Date().toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        }),
      };
      localStorage.setItem('proposal_users', JSON.stringify(storedUsers));
    }
  }, []);

  const handleLoginSuccess = (username: string) => {
    setCurrentUser(username);
    localStorage.setItem('proposal_current_user', username);

    // Fetch existing user data
    const storedUsers = JSON.parse(localStorage.getItem('proposal_users') || '{}');
    const userObj = storedUsers[username.toLowerCase()];

    if (userObj && userObj.dateProposal) {
      const dp = userObj.dateProposal;
      setSelectedDate(dp.date || '');
      setSelectedTime(dp.time || '');
      setSelectedFoods(dp.foods || []);
    }

    if (authRedirectAction === 'dashboard') {
      goToStep('dashboard');
    } else if (authRedirectAction === 'save_date') {
      saveDateData(username, selectedDate, selectedTime, selectedFoods);
      goToStep(6);
    }
    setAuthRedirectAction(null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('proposal_current_user');
    setSelectedDate('');
    setSelectedTime('');
    setSelectedFoods([]);
    setCustomFoods([]);
    goToStep(1);
  };

  // Get active proposal data for dashboard
  const getProposalData = () => {
    if (!currentUser) return null;
    const storedUsers = JSON.parse(localStorage.getItem('proposal_users') || '{}');
    const userObj = storedUsers[currentUser.toLowerCase()];
    return userObj ? userObj.dateProposal : null;
  };

  // Step 5 Continue / Skip actions
  const handleContinueToProposal = () => {
    if (currentUser) {
      saveDateData(currentUser, selectedDate, selectedTime, selectedFoods);
      goToStep(6);
    } else {
      setAuthRedirectAction('save_date');
      setIsAuthOpen(true);
    }
  };

  const handleSkipProposal = () => {
    if (currentUser) {
      saveDateData(currentUser, selectedDate, selectedTime, selectedFoods);
      goToStep('ending');
    } else {
      // Just go to ending screen if they don't want to register/login
      goToStep('ending');
    }
  };

  const handleProposalYes = () => {
    if (currentUser) {
      saveProposalData(currentUser, true);
    }
    goToStep('ending');
  };

  // Determine the progress step number for the indicator
  const progressStep =
    typeof currentStep === 'number' ? currentStep : currentStep === 'proposal' ? 6 : 6;

  // Show floating hearts and sparkles for steps 1-5, dashboard and ending
  const showAmbientEffects =
    (typeof currentStep === 'number' && currentStep <= 5) ||
    currentStep === 'ending' ||
    currentStep === 'dashboard';

  if (!isMounted) return null;

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Ambient Effects */}
      {showAmbientEffects && (
        <>
          <FloatingHearts intensity="normal" />
          <Sparkles count={25} />
        </>
      )}

      {/* Progress Indicator - Show for steps 1-6 */}
      {typeof currentStep === 'number' && (
        <motion.div
          className="fixed top-0 left-0 right-0 z-50"
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.5, type: 'spring' }}
        >
          <div className="glass-card mx-auto mt-4 max-w-xs" style={{ borderRadius: '50px', padding: '4px 8px' }}>
            <ProgressIndicator totalSteps={6} currentStep={progressStep} />
          </div>
        </motion.div>
      )}

      {/* Music Toggle */}
      <MusicToggle />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => {
          setIsAuthOpen(false);
          setAuthRedirectAction(null);
        }}
        onSuccess={handleLoginSuccess}
      />

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {currentStep === 1 && (
          <motion.div key="step1" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Step1DateInvitation
              onYes={() => goToStep(2)}
              currentUser={currentUser}
              onLoginClick={() => {
                setAuthRedirectAction('dashboard');
                setIsAuthOpen(true);
              }}
              onViewDashboard={() => goToStep('dashboard')}
            />
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div key="step2" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Step2PickDate
              selectedDate={selectedDate}
              onSelect={setSelectedDate}
              onContinue={() => goToStep(3)}
            />
          </motion.div>
        )}

        {currentStep === 3 && (
          <motion.div key="step3" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Step3PickTime
              selectedTime={selectedTime}
              onSelect={setSelectedTime}
              onContinue={() => goToStep(4)}
            />
          </motion.div>
        )}

        {currentStep === 4 && (
          <motion.div key="step4" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Step4FoodSelection
              selectedFoods={selectedFoods}
              customFoods={customFoods}
              onToggle={toggleFood}
              onAddCustom={addCustomFood}
              onContinue={() => goToStep(5)}
            />
          </motion.div>
        )}

        {currentStep === 5 && (
          <motion.div key="step5" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Step5Confirmation
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              selectedFoods={selectedFoods}
              onContinueToProposal={handleContinueToProposal}
              onSkipProposal={handleSkipProposal}
            />
          </motion.div>
        )}

        {currentStep === 6 && (
          <motion.div key="step6" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Step6EmotionalReveal onContinue={() => goToStep('proposal')} />
          </motion.div>
        )}

        {currentStep === 'proposal' && (
          <motion.div key="proposal" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <FinalProposal onYes={handleProposalYes} />
          </motion.div>
        )}

        {currentStep === 'ending' && (
          <motion.div key="ending" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <EndingScreen />
          </motion.div>
        )}

        {currentStep === 'dashboard' && (
          <motion.div key="dashboard" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <Dashboard
              username={currentUser || ''}
              proposalData={getProposalData()}
              onLogout={handleLogout}
              onStartNewFlow={() => {
                const data = getProposalData();
                if (data && data.date && data.time && data.foods.length > 0) {
                  // If they have date data but no marry decision, resume
                  if (data.married === null) {
                    goToStep(6);
                  } else {
                    goToStep(2);
                  }
                } else {
                  goToStep(2);
                }
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
