/**
 * StoryProgress.tsx
 * 
 * PROGRESS INDICATOR COMPONENT
 * 
 * Displays:
 * - Current card number / Total cards
 * - Visual progress dots
 * - Completion status
 */

import React from 'react';
import { useStory } from '../../context/StoryContext';

interface StoryProgressProps {
  className?: string;
}

const StoryProgress: React.FC<StoryProgressProps> = ({ className = '' }) => {
  const { currentCardIndex, totalCards, storySteps } = useStory();

  // Calculate completed count
  const completedCount = storySteps.filter(s => s.isCompleted).length;

  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {/* Step Dots */}
      <div className="flex items-center gap-2">
        {storySteps.map((step, index) => (
          <div
            key={step.id}
            className={`
              w-2 h-2 rounded-full transition-all duration-300 
              ${step.isCompleted 
                ? 'bg-green-500' 
                : index === currentCardIndex 
                  ? 'bg-white w-6' 
                  : 'bg-white/20'
              }
            `}
          />
        ))}
      </div>

      {/* Progress Text */}
      <div className="flex items-center gap-2 text-white">
        <span className="text-sm font-medium text-white/60">Completed</span>
        <span className="text-sm font-bold text-green-400">{completedCount}</span>
        <span className="text-sm text-white/40">/</span>
        <span className="text-sm font-bold text-white/60">{totalCards}</span>
      </div>
    </div>
  );
};

export default StoryProgress;
