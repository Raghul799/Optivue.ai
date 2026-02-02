/**
 * InterviewHub.tsx
 * 
 * INTERVIEW PROGRESS PAGE
 * Shows Mock Interview as prominent option
 */

import React from 'react';
import { motion } from 'framer-motion';

interface InterviewHubProps {
  onMockInterview?: () => void;
  onBack?: () => void;
}

const InterviewHub: React.FC<InterviewHubProps> = ({ onMockInterview, onBack }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0B1120]">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 bg-grid-pattern" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] from-[#1e293b] via-[#0f172a] to-[#020617]" />
      <div className="absolute top-[-10%] left-[20%] h-125 w-125 rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen animate-pulse" />
      <div className="absolute bottom-[-10%] right-[10%] h-150 w-150 rounded-full bg-indigo-900/20 blur-[140px] mix-blend-screen" />

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between px-8 py-6 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex items-center justify-center size-10 rounded-lg overflow-hidden">
            <img src="/Logo.png" alt="Optivue.ai Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-white text-xl font-bold tracking-tight">Optivue.ai</h2>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Title Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Start Your Journey
          </h1>
          <p className="text-lg text-white/60 max-w-lg mx-auto">
            Choose how you want to practice and improve your interview skills
          </p>
        </motion.div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full">
          {/* Mock Interview - Primary Option */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onClick={onMockInterview}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl border border-[#137fec]/30 bg-linear-to-br from-[#137fec]/20 to-blue-900/20 p-8 hover:border-[#137fec]/60 transition-all duration-300 hover:shadow-[0_0_40px_rgba(19,127,236,0.3)]">
              {/* Glow Effect */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#137fec]/30 rounded-full blur-[60px] group-hover:bg-[#137fec]/50 transition-colors" />
              
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-[#137fec] flex items-center justify-center mb-6 shadow-lg shadow-[#137fec]/30">
                  <span className="material-symbols-outlined text-white text-3xl">smart_toy</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2">Mock Interview</h3>
                <p className="text-white/60 mb-6">
                  Practice with AI-powered interview simulations tailored to your target role.
                </p>
                
                <div className="flex items-center gap-2 text-[#137fec] font-semibold group-hover:gap-4 transition-all">
                  <span>Start Now</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              </div>
              
              {/* Permanent Badge */}
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 rounded-full bg-[#137fec] text-white text-xs font-bold">
                  RECOMMENDED
                </span>
              </div>
            </div>
          </motion.div>

          {/* Quick Practice */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 hover:border-white/20 transition-all duration-300 backdrop-blur-sm">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-white/70 text-3xl">bolt</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Quick Practice</h3>
              <p className="text-white/60 mb-6">
                Short 5-minute practice sessions for specific question types.
              </p>
              
              <div className="flex items-center gap-2 text-white/60 font-semibold group-hover:text-white group-hover:gap-4 transition-all">
                <span>Coming Soon</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </motion.div>

          {/* Review History */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 hover:border-white/20 transition-all duration-300 backdrop-blur-sm">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-white/70 text-3xl">history</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Review History</h3>
              <p className="text-white/60 mb-6">
                Revisit past interviews and track your improvement over time.
              </p>
              
              <div className="flex items-center gap-2 text-white/60 font-semibold group-hover:text-white group-hover:gap-4 transition-all">
                <span>Coming Soon</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </motion.div>

          {/* Learn Tips */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 hover:border-white/20 transition-all duration-300 backdrop-blur-sm">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-white/70 text-3xl">school</span>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2">Learn Tips</h3>
              <p className="text-white/60 mb-6">
                Expert advice and strategies for acing your interviews.
              </p>
              
              <div className="flex items-center gap-2 text-white/60 font-semibold group-hover:text-white group-hover:gap-4 transition-all">
                <span>Coming Soon</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default InterviewHub;
