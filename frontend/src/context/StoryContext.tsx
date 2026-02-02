/**
 * StoryContext.tsx
 * 
 * STORYTELLING STATE MANAGEMENT - MICROSOFT EDGE STYLE
 * 
 * FLOW:
 * 1. Welcome page shows first
 * 2. Click "Next" → Story mode with 4 expanding cards (Edge style)
 * 3. Scroll/Navigate through cards
 * 4. After all cards → Interview Hub page
 * 5. Mock Interview → Login → Role Selection → Dashboard
 */

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

// ============================================================================
// STORY STEP DEFINITIONS - 4 Feature Cards
// ============================================================================
export interface StoryStep {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  screenshot: string;
  gradient: string;
  isCompleted: boolean;
}

export const INITIAL_STORY_STEPS: Omit<StoryStep, 'isCompleted'>[] = [
  {
    id: 1,
    title: 'AI MOCK INTERVIEWS',
    subtitle: 'Practice Makes Perfect',
    description: 'Get realistic interview simulations powered by AI that adapts to your responses.',
    icon: 'smart_toy',
    screenshot: '/story-screenshots/mockinterview.png',
    gradient: 'from-blue-600 to-blue-400',
  },
  {
    id: 2,
    title: 'SMART FEEDBACK',
    subtitle: 'Real-time Analysis',
    description: 'Receive instant, personalized feedback on your communication and content.',
    icon: 'analytics',
    screenshot: '/story-screenshots/feedback.png',
    gradient: 'from-blue-500 to-sky-400',
  },
  {
    id: 3,
    title: 'PROGRESS TRACKING',
    subtitle: 'Watch Your Growth',
    description: 'Track your improvement over time with detailed performance metrics.',
    icon: 'trending_up',
    screenshot: '/story-screenshots/progress.png',
    gradient: 'from-sky-500 to-blue-400',
  },
  {
    id: 4,
    title: 'ROLE-BASED ACCESS',
    subtitle: 'Tailored Experience',
    description: 'Whether job seeker or recruiter, get tools designed for your needs.',
    icon: 'people',
    screenshot: '/story-screenshots/roles.png',
    gradient: 'from-blue-500 to-cyan-400',
  },
];

// ============================================================================
// CONTEXT TYPES
// ============================================================================
type ViewMode = 'welcome' | 'story-cards' | 'interview-hub' | 'login' | 'signup' | 'role-selection' | 'jobseeker-dashboard' | 'recruiter-dashboard';

interface StoryContextType {
  viewMode: ViewMode;
  storySteps: StoryStep[];
  currentCardIndex: number;
  totalCards: number;
  progress: number;
  
  // Navigation
  startStoryMode: () => void;
  goToNextCard: () => void;
  goToPrevCard: () => void;
  goToCard: (index: number) => void;
  finishStory: () => void;
  
  // Page Navigation
  goToInterviewHub: () => void;
  goToLogin: () => void;
  goToSignUp: () => void;
  goToRoleSelection: () => void;
  goToDashboard: (role: 'jobseeker' | 'recruiter') => void;
  goBack: () => void;
  goToWelcome: () => void;
}

const StoryContext = createContext<StoryContextType | null>(null);

// ============================================================================
// STORY PROVIDER
// ============================================================================
interface StoryProviderProps {
  children: ReactNode;
}

export const StoryProvider: React.FC<StoryProviderProps> = ({ children }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('welcome');
  const [storySteps] = useState<StoryStep[]>(
    INITIAL_STORY_STEPS.map(step => ({ ...step, isCompleted: false }))
  );
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [navigationHistory, setNavigationHistory] = useState<ViewMode[]>([]);

  const totalCards = storySteps.length;
  const progress = ((currentCardIndex + 1) / totalCards) * 100;

  // Navigation functions
  const startStoryMode = useCallback(() => {
    setViewMode('story-cards');
    setCurrentCardIndex(0);
  }, []);

  const goToNextCard = useCallback(() => {
    if (currentCardIndex < totalCards - 1) {
      setCurrentCardIndex(prev => prev + 1);
    }
  }, [currentCardIndex, totalCards]);

  const goToPrevCard = useCallback(() => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(prev => prev - 1);
    }
  }, [currentCardIndex]);

  const goToCard = useCallback((index: number) => {
    if (index >= 0 && index < totalCards) {
      setCurrentCardIndex(index);
    }
  }, [totalCards]);

  const finishStory = useCallback(() => {
    setViewMode('interview-hub');
  }, []);

  // Page navigation
  const goToInterviewHub = useCallback(() => {
    setNavigationHistory(prev => [...prev, viewMode]);
    setViewMode('interview-hub');
  }, [viewMode]);

  const goToLogin = useCallback(() => {
    setNavigationHistory(prev => [...prev, viewMode]);
    setViewMode('login');
  }, [viewMode]);

  const goToSignUp = useCallback(() => {
    setNavigationHistory(prev => [...prev, viewMode]);
    setViewMode('signup');
  }, [viewMode]);

  const goToRoleSelection = useCallback(() => {
    setNavigationHistory(prev => [...prev, viewMode]);
    setViewMode('role-selection');
  }, [viewMode]);

  const goToDashboard = useCallback((role: 'jobseeker' | 'recruiter') => {
    setNavigationHistory(prev => [...prev, viewMode]);
    setViewMode(role === 'jobseeker' ? 'jobseeker-dashboard' : 'recruiter-dashboard');
  }, [viewMode]);

  const goBack = useCallback(() => {
    if (navigationHistory.length > 0) {
      const prevView = navigationHistory[navigationHistory.length - 1];
      setNavigationHistory(prev => prev.slice(0, -1));
      setViewMode(prevView);
    } else {
      setViewMode('welcome');
    }
  }, [navigationHistory]);

  const goToWelcome = useCallback(() => {
    setNavigationHistory([]);
    setViewMode('welcome');
    setCurrentCardIndex(0);
  }, []);

  // Keyboard navigation for story cards
  useEffect(() => {
    if (viewMode !== 'story-cards') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          goToNextCard();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          goToPrevCard();
          break;
        case 'Enter':
          if (currentCardIndex === totalCards - 1) {
            finishStory();
          } else {
            goToNextCard();
          }
          break;
        case 'Escape':
          setViewMode('welcome');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, currentCardIndex, goToNextCard, goToPrevCard, finishStory, totalCards]);

  const contextValue: StoryContextType = {
    viewMode,
    storySteps,
    currentCardIndex,
    totalCards,
    progress,
    startStoryMode,
    goToNextCard,
    goToPrevCard,
    goToCard,
    finishStory,
    goToInterviewHub,
    goToLogin,
    goToSignUp,
    goToRoleSelection,
    goToDashboard,
    goBack,
    goToWelcome,
  };

  return (
    <StoryContext.Provider value={contextValue}>
      {children}
    </StoryContext.Provider>
  );
};

export const useStory = (): StoryContextType => {
  const context = useContext(StoryContext);
  if (!context) {
    throw new Error('useStory must be used within a StoryProvider');
  }
  return context;
};
