/**
 * StoryPageView.tsx
 * 
 * FULL-SCREEN INTERACTIVE PAGE VIEW
 * 
 * When user clicks on a story card, this component:
 * 1. Shows the ACTUAL page component (fully interactive)
 * 2. Adds a floating "Complete & Continue" button
 * 3. Allows user to explore the real page
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useStory } from '../../context/StoryContext';

// Import actual page components
import Login from '../../pages/Login';
import RoleSelection from '../../pages/RoleSelection';
import MockInterviewSetup from '../../pages/MockInterviewSetup';
import InterviewProgress from '../../pages/InterviewProgress';

const StoryPageView: React.FC = () => {
  const { 
    activePageKey, 
    activeStepIndex, 
    storySteps,
    completeCurrentStep, 
    closePage 
  } = useStory();

  if (activeStepIndex === null || !activePageKey) return null;

  const currentStep = storySteps[activeStepIndex];

  // Render the actual page component
  const renderPage = () => {
    switch (activePageKey) {
      case 'login':
        return <Login />;
      case 'roleselection':
        return <RoleSelection />;
      case 'mocksetup':
        return <MockInterviewSetup />;
      case 'interviewprogress':
        return <InterviewProgress />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-1000 bg-[#0B1120]"
    >
      {/* The actual page */}
      <div className="w-full h-full overflow-auto">
        {renderPage()}
      </div>

      {/* Floating Action Bar */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-1001"
      >
        <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-2 shadow-2xl">
          {/* Page info */}
          <div className="px-4 py-2 border-r border-white/10">
            <p className="text-xs text-white/50 uppercase tracking-wider font-medium">Viewing</p>
            <p className="text-white font-semibold">{currentStep.subtitle}</p>
          </div>

          {/* Back button */}
          <button
            onClick={closePage}
            className="
              flex items-center gap-2 px-4 py-3 rounded-xl
              bg-white/5 hover:bg-white/10
              text-white/70 hover:text-white
              font-medium transition-all duration-300
            "
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back</span>
          </button>

          {/* Complete button */}
          <button
            onClick={completeCurrentStep}
            className="
              flex items-center gap-2 px-6 py-3 rounded-xl
              bg-[#137fec] hover:bg-[#1a8fff]
              text-white font-semibold
              shadow-lg shadow-[#137fec]/30
              transition-all duration-300
              hover:shadow-xl hover:shadow-[#137fec]/40
              hover:scale-[1.02] active:scale-[0.98]
            "
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>Complete & Continue</span>
          </button>
        </div>
      </motion.div>

      {/* Close button (top right) */}
      <button
        onClick={closePage}
        className="
          fixed top-6 right-6 z-1001
          w-10 h-10 rounded-full
          bg-white/10 hover:bg-white/20 backdrop-blur-sm
          border border-white/20
          flex items-center justify-center
          text-white/70 hover:text-white
          transition-all duration-300
        "
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </motion.div>
  );
};

export default StoryPageView;
