/**
 * StoryExperience.tsx
 * 
 * MAIN EXPERIENCE WRAPPER
 * 
 * Handles all view switching:
 * Welcome → Story Cards → Interview Hub → Login → Role Selection → Dashboard
 */

import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { StoryProvider, useStory } from '../../context/StoryContext';
import StoryContainer from './StoryContainer';

// Import pages
import Welcome from '../../pages/welcome';
import InterviewHub from '../../pages/InterviewHub';
import Login from '../../pages/Login';
import SignUp from '../../pages/SignUp';
import RoleSelection from '../../pages/RoleSelection';
import JobSeekerDashboard from '../../pages/JobSeekerDashboard';
import RecruiterDashboard from '../../pages/RecruiterDashboard';

const pageVariants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

/**
 * Inner component that handles view switching
 */
const StoryExperienceInner: React.FC = () => {
  const { 
    viewMode, 
    startStoryMode, 
    goToLogin, 
    goToSignUp, 
    goToRoleSelection,
    goToDashboard,
    goBack,
  } = useStory();

  return (
    <AnimatePresence mode="wait">
      {viewMode === 'welcome' && (
        <motion.div key="welcome" {...pageVariants}>
          <Welcome onNext={startStoryMode} />
        </motion.div>
      )}
      
      {viewMode === 'story-cards' && (
        <motion.div key="story" {...pageVariants}>
          <StoryContainer />
        </motion.div>
      )}
      
      {viewMode === 'interview-hub' && (
        <motion.div key="interview-hub" {...pageVariants}>
          <InterviewHub 
            onMockInterview={goToLogin}
            onBack={goBack}
          />
        </motion.div>
      )}
      
      {viewMode === 'login' && (
        <motion.div key="login" {...pageVariants}>
          <Login 
            onSignUp={goToSignUp}
            onNext={goToRoleSelection}
          />
        </motion.div>
      )}
      
      {viewMode === 'signup' && (
        <motion.div key="signup" {...pageVariants}>
          <SignUp 
            onLogin={goToLogin}
            onNext={goToRoleSelection}
          />
        </motion.div>
      )}
      
      {viewMode === 'role-selection' && (
        <motion.div key="role-selection" {...pageVariants}>
          <RoleSelection 
            onLogin={goBack}
            onSelectRole={goToDashboard}
          />
        </motion.div>
      )}
      
      {viewMode === 'jobseeker-dashboard' && (
        <motion.div key="jobseeker-dashboard" {...pageVariants}>
          <JobSeekerDashboard onBack={goBack} />
        </motion.div>
      )}
      
      {viewMode === 'recruiter-dashboard' && (
        <motion.div key="recruiter-dashboard" {...pageVariants}>
          <RecruiterDashboard onBack={goBack} />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Main export - wraps with provider
 */
const StoryExperience: React.FC = () => {
  return (
    <StoryProvider>
      <StoryExperienceInner />
    </StoryProvider>
  );
};

export default StoryExperience;
