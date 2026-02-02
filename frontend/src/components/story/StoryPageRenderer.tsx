/**
 * StoryPageRenderer.tsx
 * 
 * EMBEDDED PAGE RENDERER WITH BLUR EFFECT
 * 
 * This component:
 * 1. Renders the REAL application page in the background
 * 2. Applies blur effect to create depth
 * 3. Prevents interaction with the background page
 * 4. Handles smooth page transitions
 * 
 * NOTE: This file is kept for backwards compatibility but 
 * StoryPageView.tsx is now the primary page renderer.
 */

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { StoryStep } from '../../context/StoryContext';

// Import actual page components
import Login from '../../pages/Login';
import RoleSelection from '../../pages/RoleSelection';
import MockInterviewSetup from '../../pages/MockInterviewSetup';
import InterviewProgress from '../../pages/InterviewProgress';

interface StoryPageRendererProps {
  step: StoryStep;
  isActive: boolean;
}

// Map page keys to actual components
const PAGE_COMPONENTS: Record<StoryStep['pageKey'], React.FC<Record<string, unknown>>> = {
  login: Login as React.FC<Record<string, unknown>>,
  roleselection: RoleSelection as React.FC<Record<string, unknown>>,
  mocksetup: MockInterviewSetup as React.FC<Record<string, unknown>>,
  interviewprogress: InterviewProgress as React.FC<Record<string, unknown>>,
};

const StoryPageRenderer: React.FC<StoryPageRendererProps> = ({ step, isActive }) => {
  const PageComponent = PAGE_COMPONENTS[step.pageKey];

  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          key={step.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 z-0"
        >
          {/* Page Container with blur */}
          <div className="relative w-full h-full">
            {/* Blur overlay - creates the frosted glass effect */}
            <div 
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                backdropFilter: 'blur(2px)',
                WebkitBackdropFilter: 'blur(2px)',
              }}
            />

            {/* Dark overlay for better card contrast */}
            <div className="absolute inset-0 z-10 bg-black/30 pointer-events-none" />

            {/* Actual Page Content - pointer-events-none prevents interaction */}
            <div className="w-full h-full pointer-events-none overflow-hidden">
              <PageComponent />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StoryPageRenderer;
