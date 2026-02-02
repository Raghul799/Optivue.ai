/**
 * RoleSelection.tsx
 * 
 * GLASS THEME ROLE SELECTION PAGE
 * Job Seeker or HR Recruiter selection
 */

import React from 'react';
import { motion } from 'framer-motion';

interface RoleSelectionProps {
  onLogin?: () => void;
  onSelectRole?: (role: 'jobseeker' | 'recruiter') => void;
  onNext?: () => void;
}

const RoleSelection: React.FC<RoleSelectionProps> = ({ onLogin, onSelectRole }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0B1120]">
      {/* Background Effects - Glass Theme */}
      <div className="absolute inset-0 z-0 bg-grid-pattern" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-blue-900/20 via-[#0f172a] to-[#020617]" />
      
      {/* Animated Glass Orbs */}
      <div className="absolute top-[10%] left-[10%] h-100 w-100 rounded-full bg-linear-to-br from-blue-500/20 to-cyan-500/10 blur-[100px] animate-pulse" />
      <div className="absolute bottom-[10%] right-[10%] h-125 w-125 rounded-full bg-linear-to-br from-blue-500/20 to-sky-500/10 blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 h-150 w-150 rounded-full bg-linear-to-br from-indigo-500/10 to-blue-500/5 blur-[150px]" />

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between px-8 py-6 border-b border-white/5 backdrop-blur-md bg-white/2">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10">
            <img src="/Logo.png" alt="Optivue.ai Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-white text-xl font-bold tracking-tight">Optivue.ai</h2>
        </div>
        <button 
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all border border-transparent hover:border-white/10 cursor-pointer"
          onClick={onLogin}
          type="button"
        >
          <span className="material-symbols-outlined text-lg">arrow_back</span>
          <span>Back to Login</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-center items-center px-4 py-12">
        {/* Title Section with Glass Effect */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-6">
            <span className="material-symbols-outlined text-[#137fec] text-sm">verified</span>
            <span className="text-xs font-medium text-white/60 uppercase tracking-widest">Account Created Successfully</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white via-white to-white/50 mb-4">
            Choose your path
          </h1>
          <p className="text-lg text-white/50 font-light">
            Select your role to unlock the full potential of Optivue.ai
          </p>
        </motion.div>

        {/* Role Cards - Glass Morphism */}
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-5xl justify-center items-stretch">
          {/* Job Seeker Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="group flex-1 max-w-md cursor-pointer"
            onClick={() => onSelectRole?.('jobseeker')}
          >
            <div className="relative h-full overflow-hidden rounded-3xl">
              {/* Glass Background */}
              <div className="absolute inset-0 bg-linear-to-br from-white/10 via-white/5 to-transparent backdrop-blur-2xl" />
              <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Border Glow */}
              <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-[#137fec]/30 transition-colors duration-500" />
              <div className="absolute -inset-1 rounded-3xl bg-linear-to-br from-[#137fec]/0 to-cyan-500/0 group-hover:from-[#137fec]/20 group-hover:to-cyan-500/10 blur-xl transition-all duration-500 -z-10" />
              
              {/* Content */}
              <div className="relative p-8 lg:p-10 flex flex-col h-full">
                {/* Icon Container */}
                <div className="mb-8">
                  <div className="relative inline-block">
                    <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-[#137fec] to-cyan-500 flex items-center justify-center shadow-lg shadow-[#137fec]/30 group-hover:shadow-[#137fec]/50 transition-shadow duration-500">
                      <span className="material-symbols-outlined text-white text-4xl">person_search</span>
                    </div>
                    {/* Floating particles */}
                    <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-cyan-400/50 blur-sm animate-pulse" />
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-[#137fec] transition-colors duration-300">
                  Job Seeker
                </h3>
                <p className="text-white/50 leading-relaxed text-lg mb-8 grow">
                  Prepare smarter. Interview with confidence. Track your growth and land your dream job.
                </p>

                {/* Features List */}
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#137fec]/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[#137fec] text-sm">check</span>
                    </div>
                    <span className="text-white/70">AI mock interviews</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#137fec]/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[#137fec] text-sm">check</span>
                    </div>
                    <span className="text-white/70">Personalized feedback</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#137fec]/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[#137fec] text-sm">check</span>
                    </div>
                    <span className="text-white/70">Resume ATS optimization</span>
                  </li>
                </ul>

                {/* CTA */}
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white/30 uppercase tracking-widest">For Talent</span>
                  <div className="flex items-center justify-center size-12 rounded-full bg-white/5 group-hover:bg-[#137fec] text-white/60 group-hover:text-white transition-all duration-300 border border-white/10 group-hover:border-[#137fec]">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* HR Recruiter Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="group flex-1 max-w-md cursor-pointer"
            onClick={() => onSelectRole?.('recruiter')}
          >
            <div className="relative h-full overflow-hidden rounded-3xl">
              {/* Glass Background */}
              <div className="absolute inset-0 bg-linear-to-br from-white/10 via-white/5 to-transparent backdrop-blur-2xl" />
              <div className="absolute inset-0 bg-linear-to-br from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Border Glow */}
              <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-indigo-500/30 transition-colors duration-500" />
              <div className="absolute -inset-1 rounded-3xl bg-linear-to-br from-indigo-500/0 to-blue-500/0 group-hover:from-indigo-500/20 group-hover:to-blue-500/10 blur-xl transition-all duration-500 -z-10" />
              
              {/* Content */}
              <div className="relative p-8 lg:p-10 flex flex-col h-full">
                {/* Icon Container */}
                <div className="mb-8">
                  <div className="relative inline-block">
                    <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-indigo-500 to-blue-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-shadow duration-500">
                      <span className="material-symbols-outlined text-white text-4xl">business_center</span>
                    </div>
                    {/* Floating particles */}
                    <div className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-blue-400/50 blur-sm animate-pulse" />
                  </div>
                </div>
                
                <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors duration-300">
                  HR Recruiter
                </h3>
                <p className="text-white/50 leading-relaxed text-lg mb-8 grow">
                  Find top talent faster. Streamline your hiring process with AI-powered assessments.
                </p>

                {/* Features List */}
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-indigo-400 text-sm">check</span>
                    </div>
                    <span className="text-white/70">Candidate screening</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-indigo-400 text-sm">check</span>
                    </div>
                    <span className="text-white/70">Interview scheduling</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <span className="material-symbols-outlined text-indigo-400 text-sm">check</span>
                    </div>
                    <span className="text-white/70">Performance analytics</span>
                  </li>
                </ul>

                {/* CTA */}
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-semibold text-white/30 uppercase tracking-widest">For Hiring</span>
                  <div className="flex items-center justify-center size-12 rounded-full bg-white/5 group-hover:bg-indigo-500 text-white/60 group-hover:text-white transition-all duration-300 border border-white/10 group-hover:border-indigo-500">
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default RoleSelection;
