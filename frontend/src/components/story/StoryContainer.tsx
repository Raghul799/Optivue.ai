/**
 * StoryContainer.tsx
 * 
 * MICROSOFT EDGE STYLE STORYTELLING
 * 
 * Shows 4 expanding cards with scroll/click navigation
 * Cards grow larger when active
 * Includes progress indicator and navigation
 */

import React, { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStory } from '../../context/StoryContext';
import StoryCard from './StoryCard.tsx';

const StoryContainer: React.FC = () => {
  const { 
    storySteps,
    currentCardIndex,
    totalCards,
    progress,
    goToNextCard,
    goToPrevCard,
    goToCard,
    finishStory,
  } = useStory();

  // Throttle ref for scroll
  const lastScrollTime = useRef<number>(0);
  const SCROLL_THROTTLE_MS = 600;

  // Scroll handler for card navigation
  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    
    const now = Date.now();
    if (now - lastScrollTime.current < SCROLL_THROTTLE_MS) return;

    if (e.deltaY > 30) {
      if (currentCardIndex === totalCards - 1) {
        finishStory();
      } else {
        goToNextCard();
      }
      lastScrollTime.current = now;
    } else if (e.deltaY < -30) {
      goToPrevCard();
      lastScrollTime.current = now;
    }
  }, [currentCardIndex, totalCards, goToNextCard, goToPrevCard, finishStory]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    window.addEventListener('wheel', handleWheel, { passive: false });

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('wheel', handleWheel);
    };
  }, [handleWheel]);

  const isLastCard = currentCardIndex === totalCards - 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#0B1120] overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 bg-grid-pattern" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] from-[#1e293b] via-[#0f172a] to-[#020617]" />
      <div className="absolute top-[-10%] left-[20%] h-125 w-125 rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[10%] h-150 w-150 rounded-full bg-indigo-900/20 blur-[140px] mix-blend-screen"></div>
      
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-60 flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-lg overflow-hidden">
            <img src="/Logo.png" alt="Optivue.ai Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-white text-xl font-bold tracking-tight">Optivue.ai</h2>
        </div>

        {/* Explore Features Badge */}
        <div className="flex items-center gap-3">
          <span className="text-white/40 text-sm font-medium">Explore Features</span>
        </div>
      </header>

      {/* Story Cards Container */}
      <div className="relative w-full h-full flex items-center justify-center">
        <AnimatePresence>
          {storySteps.map((step, index) => (
            <StoryCard
              key={step.id}
              step={step}
              index={index}
              isActive={index === currentCardIndex}
              isNext={index === currentCardIndex + 1}
              totalCards={totalCards}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation - Microsoft Edge Style */}
      <footer className="absolute bottom-0 left-0 right-0 z-60 flex items-center justify-between px-8 py-6">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center size-8 rounded-lg overflow-hidden">
            <img src="/Logo.png" alt="Logo" className="w-full h-full object-contain opacity-60" />
          </div>
          <span className="text-white/60 text-sm font-medium">Feature Tour</span>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center gap-4">
          {/* Left Arrow */}
          <button
            onClick={goToPrevCard}
            disabled={currentCardIndex === 0}
            className={`
              w-12 h-12 rounded-full border border-white/20
              flex items-center justify-center
              transition-all duration-300
              ${currentCardIndex === 0 
                ? 'opacity-30 cursor-not-allowed' 
                : 'hover:bg-white/10 hover:border-white/40 cursor-pointer'
              }
            `}
          >
            <span className="material-symbols-outlined text-white text-xl">arrow_back</span>
          </button>

          {/* Next Button */}
          <button
            onClick={isLastCard ? finishStory : goToNextCard}
            className="
              h-12 px-8 rounded-full
              flex items-center gap-3
              bg-white text-black font-semibold
              hover:bg-white/90
              transition-all duration-300
              shadow-lg shadow-white/20
              cursor-pointer
            "
          >
            <span>{isLastCard ? 'Get Started' : 'Next'}</span>
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center gap-3">
          <span className="text-white/60 text-sm">Progress</span>
          <span className="text-white font-bold">{Math.round(progress)}%</span>
        </div>
      </footer>

      {/* Step Indicators - Dots */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {storySteps.map((_, index) => (
          <button
            key={index}
            onClick={() => goToCard(index)}
            className={`
              transition-all duration-300 rounded-full cursor-pointer
              ${index === currentCardIndex 
                ? 'w-8 h-2 bg-white' 
                : 'w-2 h-2 bg-white/30 hover:bg-white/50'
              }
            `}
          />
        ))}
      </div>

      {/* Scroll Hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-xs">Click next or scroll to advance</span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <span className="material-symbols-outlined text-lg">keyboard_arrow_down</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StoryContainer;
