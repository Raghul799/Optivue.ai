/**
 * RecruiterDashboard.tsx
 * 
 * HR RECRUITER DASHBOARD
 */

import React from 'react';
import { motion } from 'framer-motion';

interface RecruiterDashboardProps {
  onBack?: () => void;
}

const RecruiterDashboard: React.FC<RecruiterDashboardProps> = ({ onBack }) => {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0B1120]">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 bg-grid-pattern" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] from-[#1e293b] via-[#0f172a] to-[#020617]" />
      <div className="absolute top-[-10%] right-[20%] h-125 w-125 rounded-full bg-purple-600/20 blur-[120px] mix-blend-screen" />

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between px-8 py-6 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center size-10 rounded-lg overflow-hidden">
            <img src="/Logo.png" alt="Optivue.ai Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h2 className="text-white text-xl font-bold tracking-tight">Recruiter Dashboard</h2>
            <p className="text-white/40 text-sm">Manage your hiring process</p>
          </div>
        </div>
        <button 
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined">logout</span>
          <span>Sign Out</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white mb-2">Hiring Overview</h1>
            <p className="text-white/50">Manage candidates and track recruitment progress</p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Active Positions', value: '8', icon: 'work', color: 'from-purple-500 to-pink-500' },
              { label: 'Total Candidates', value: '142', icon: 'people', color: 'from-blue-500 to-cyan-500' },
              { label: 'Interviews Scheduled', value: '23', icon: 'event', color: 'from-green-500 to-emerald-500' },
              { label: 'Offers Sent', value: '5', icon: 'mail', color: 'from-amber-500 to-orange-500' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <div className={`absolute top-0 right-0 w-20 h-20 rounded-full bg-linear-to-br ${stat.color} blur-2xl opacity-30`} />
                <div className="relative">
                  <span className="material-symbols-outlined text-white/40 text-2xl mb-4 block">{stat.icon}</span>
                  <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-white/50 text-sm">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="rounded-2xl border border-purple-500/30 bg-linear-to-br from-purple-500/20 to-pink-900/20 p-8 cursor-pointer hover:border-purple-500/50 transition-all">
              <div className="w-14 h-14 rounded-xl bg-purple-500 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-white text-2xl">add_circle</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Post New Job</h3>
              <p className="text-white/50">Create a new job listing</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 cursor-pointer hover:border-white/20 transition-all">
              <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-white/70 text-2xl">group</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">View Candidates</h3>
              <p className="text-white/50">Review all applicants</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 cursor-pointer hover:border-white/20 transition-all">
              <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-white/70 text-2xl">bar_chart</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Analytics</h3>
              <p className="text-white/50">View hiring metrics</p>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default RecruiterDashboard;
