/**
 * StoryCard.tsx
 * 
 * MICROSOFT EDGE YEAR IN REVIEW STYLE CARD
 * 
 * Features:
 * - Large main card on left side
 * - Smaller preview card on right side
 * - Category badge, title, screenshot, description
 * - Beautiful animations
 */

import React from 'react';
import { motion } from 'framer-motion';
import type { StoryStep } from '../../context/StoryContext';

interface StoryCardProps {
  step: StoryStep;
  index: number;
  isActive: boolean;
  isNext: boolean;
  totalCards: number;
}

const StoryCard: React.FC<StoryCardProps> = ({ step, isActive, isNext }) => {
  // Main card (left side) - large
  if (isActive) {
    return (
      <motion.div
        initial={{ opacity: 0, x: -100, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -100, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="absolute left-8 lg:left-16 xl:left-24 top-1/2 -translate-y-1/2 z-20"
      >
        <div className="relative group">
          {/* Outer Glow */}
          <div className={`
            absolute -inset-4 rounded-3xl blur-2xl
            bg-linear-to-br ${step.gradient} opacity-20
          `} />

          {/* Main Card */}
          <div className="relative w-120 lg:w-130 xl:w-140 overflow-hidden rounded-2xl border border-white/10 bg-linear-to-b from-white/8 to-white/5 shadow-2xl backdrop-blur-xl">
            {/* Category Badge */}
            <div className="absolute top-5 left-5 z-20">
              <div className={`
                inline-flex items-center gap-2 px-4 py-2 rounded-full
                bg-linear-to-r ${step.gradient}
                shadow-lg
              `}>
                <span className="text-xs font-bold tracking-widest uppercase text-white">
                  {step.title}
                </span>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="pt-16 px-6 pb-6">
              {/* Logo/Icon Section */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`
                  w-12 h-12 rounded-xl bg-linear-to-br ${step.gradient}
                  flex items-center justify-center shadow-lg
                `}>
                  <span className="material-symbols-outlined text-white text-2xl">{step.icon}</span>
                </div>
                <h2 className="text-2xl font-bold text-white">{step.subtitle}</h2>
              </div>

              {/* Screenshot/Preview Area */}
              <div className="relative rounded-xl overflow-hidden bg-white/5 border border-white/10 mb-6">
                <div className="aspect-16/10 relative">
                  {/* Browser-like header */}
                  <div className="absolute top-0 left-0 right-0 h-8 bg-gray-200 flex items-center px-3 gap-2 z-10">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                      <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                      <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-white rounded-full h-5 flex items-center px-3">
                        <span className="text-[10px] text-gray-500">optivue.ai</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Screenshot */}
                  <div className="pt-8 h-full bg-linear-to-br from-slate-800 to-slate-900">
                    <img 
                      src={step.screenshot} 
                      alt={step.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    {/* Fallback gradient with icon */}
                    <div className="absolute inset-0 pt-8 flex items-center justify-center">
                      <div className={`w-24 h-24 rounded-2xl bg-linear-to-br ${step.gradient} flex items-center justify-center opacity-40`}>
                        <span className="material-symbols-outlined text-white text-5xl">{step.icon}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-white/70 text-base leading-relaxed">
                {step.description}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Preview card (right side) - smaller
  if (isNext) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 100, scale: 0.8 }}
        animate={{ opacity: 0.7, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 100, scale: 0.8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="absolute right-8 lg:right-16 xl:right-24 top-1/2 -translate-y-1/2 z-10"
      >
        <div className="relative">
          {/* Preview Card - Smaller */}
          <div className="w-70 lg:w-80 xl:w-90 overflow-hidden rounded-2xl border border-white/10 bg-linear-to-b from-white/8 to-white/5 shadow-xl backdrop-blur-xl">
            {/* Preview Image */}
            <div className="aspect-4/3 relative overflow-hidden">
              <img 
                src={step.screenshot} 
                alt={step.title}
                className="w-full h-full object-cover opacity-60"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              {/* Fallback */}
              <div className={`absolute inset-0 bg-linear-to-br ${step.gradient} opacity-20`} />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`w-16 h-16 rounded-xl bg-linear-to-br ${step.gradient} flex items-center justify-center opacity-60`}>
                  <span className="material-symbols-outlined text-white text-3xl">{step.icon}</span>
                </div>
              </div>
              
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-linear-to-t from-[#0B1120] via-transparent to-transparent" />
            </div>

            {/* Preview Title */}
            <div className="p-4">
              <div className={`
                inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3
                bg-linear-to-r ${step.gradient} opacity-80
              `}>
                <span className="text-[10px] font-bold tracking-widest uppercase text-white">
                  {step.title}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white/80">{step.subtitle}</h3>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Hidden cards
  return null;
};

export default StoryCard;
