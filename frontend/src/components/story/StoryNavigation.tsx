/**
 * StoryNavigation.tsx
 * 
 * BOTTOM NAVIGATION BAR (Microsoft Edge Style)
 * 
 * Shows:
 * - Back/Next arrows for card navigation
 * - Progress indicator
 * - "Finish" button when all cards completed
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useStory } from '../../context/StoryContext';

const StoryNavigation: React.FC = () => {
  const { 
    currentCardIndex, 
    totalCards,
    storySteps,
    goToNextCard, 
    goToPrevCard,
    allCompleted,
    finishStory,
  } = useStory();

  const isFirstCard = currentCardIndex === 0;
  const isLastCard = currentCardIndex === totalCards - 1;
  const completedCount = storySteps.filter(s => s.isCompleted).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 z-100 pb-8 pt-4 px-6 pointer-events-none"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

      {/* Navigation Container */}
      <div className="relative flex flex-col items-center gap-4 pointer-events-auto">
        {/* Hint Text */}
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <span>Click a card to explore, or scroll to browse</span>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-4">
          {/* Back Button */}
          <button
            onClick={goToPrevCard}
            disabled={isFirstCard}
            className={`
              group flex items-center justify-center
              w-14 h-14 rounded-full
              border-2 border-white/20
              bg-white/5 backdrop-blur-sm
              transition-all duration-300
              ${isFirstCard
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-white/10 hover:border-white/40 hover:scale-105'
              }
            `}
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Main Action Button */}
          {allCompleted ? (
            <button
              onClick={finishStory}
              className="
                group flex items-center gap-3
                px-8 py-4 rounded-full
                bg-green-500 text-white
                font-semibold text-base
                transition-all duration-300
                hover:scale-105 hover:shadow-xl hover:shadow-green-500/30
              "
            >
              <span>Finish Tour</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </button>
          ) : (
            <button
              onClick={goToNextCard}
              disabled={isLastCard}
              className={`
                group flex items-center gap-3
                px-8 py-4 rounded-full
                bg-white text-gray-900
                font-semibold text-base
                transition-all duration-300
                hover:scale-105 hover:shadow-xl hover:shadow-white/20
                ${isLastCard ? 'opacity-50' : ''}
              `}
            >
              <span>Next</span>
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Forward Button */}
          <button
            onClick={goToNextCard}
            disabled={isLastCard}
            className={`
              group flex items-center justify-center
              w-14 h-14 rounded-full
              border-2 border-white/20
              bg-white/5 backdrop-blur-sm
              transition-all duration-300
              ${isLastCard
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-white/10 hover:border-white/40 hover:scale-105'
              }
            `}
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-4 text-sm">
          <span className="text-white/50">Progress</span>
          <div className="flex items-center gap-1">
            <span className="text-green-400 font-bold">{completedCount}</span>
            <span className="text-white/30">/</span>
            <span className="text-white/60">{totalCards}</span>
          </div>
          <span className="text-white/30">completed</span>
        </div>
      </div>
    </motion.div>
  );
};

export default StoryNavigation;
