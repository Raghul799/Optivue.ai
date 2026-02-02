import React, { useState } from 'react';

interface MockInterviewSetupProps {
  onInitialize?: () => void;
  onNext?: () => void;
}

const MockInterviewSetup: React.FC<MockInterviewSetupProps> = ({ onInitialize, onNext }) => {
  const [jobTitle, setJobTitle] = useState('');
  const [difficulty, setDifficulty] = useState(50);
  const [duration, setDuration] = useState('30m');
  const [focusAreas, setFocusAreas] = useState<string[]>(['Technical']);

  const difficultyLabel = difficulty <= 33 ? 'CASUAL' : difficulty <= 66 ? 'INTERMEDIATE' : 'INTENSE';

  const toggleFocusArea = (area: string) => {
    setFocusAreas(prev => 
      prev.includes(area) ? prev.filter(a => a !== area) : [...prev, area]
    );
  };

  const handleInitialize = () => {
    console.log('Initializing with:', { jobTitle, difficulty, duration, focusAreas });
    onInitialize?.();
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#0B1120]">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 bg-grid-pattern"></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] from-[#1e293b] via-[#0f172a] to-[#020617]"></div>
      <div className="absolute top-[-10%] left-[20%] h-125 w-125 rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen animate-pulse duration-4000"></div>
      <div className="absolute bottom-[-10%] right-[10%] h-150 w-150 rounded-full bg-indigo-900/20 blur-[140px] mix-blend-screen"></div>
      <div className="absolute top-[40%] left-[-10%] h-100 w-100 rounded-full bg-purple-900/10 blur-[100px] mix-blend-overlay"></div>
      <div className="absolute inset-0 z-0 bg-noise pointer-events-none opacity-[0.03]"></div>

      <div className="relative z-10 flex h-full grow flex-col">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-6 lg:px-12 backdrop-blur-sm border-b border-white/3">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center size-10 rounded-lg overflow-hidden">
              <img src="/Logo.png" alt="Optivue.ai Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-white text-lg font-bold tracking-tight">
              Optivue.ai
            </h2>
          </div>
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="text-right hidden sm:block">
              <p className="text-xs text-white/30 font-medium group-hover:text-white/50 transition-colors">Logged in as</p>
              <p className="text-sm text-white/80 font-medium">Alex Morgan</p>
            </div>
            <div className="size-10 rounded-full bg-white/5 p-0.5 border border-white/10 group-hover:border-blue-500/50 transition-colors shadow-inner">
              <div className="size-full rounded-full bg-linear-to-br from-blue-400 to-purple-600"></div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-8 md:py-12">
          <div className="relative w-full max-w-150 group">
            <div className="absolute -inset-0.5 rounded-2xl bg-linear-to-b from-blue-500/20 to-purple-600/20 opacity-30 blur-2xl transition duration-1000 group-hover:opacity-50"></div>
            <div className="relative flex flex-col w-full rounded-2xl border border-white/20 bg-linear-to-b from-white/12 to-white/8 backdrop-blur-xl shadow-glass overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/30 to-transparent"></div>
              
              {/* Title Section */}
              <div className="px-8 pt-10 pb-6 text-center">
                <div className="mb-5 inline-flex items-center justify-center rounded-full bg-blue-500/10 px-4 py-1.5 text-[11px] font-bold tracking-widest text-blue-400 border border-blue-500/20 shadow-[0_0_10px_rgba(59,130,246,0.1)] uppercase">
                  Optivue.ai
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-3 drop-shadow-sm">
                  Configure Your Session
                </h1>
                <p className="text-white/50 text-base md:text-lg max-w-md mx-auto font-light leading-relaxed">
                  Customize the AI persona and difficulty to match your target interview environment.
                </p>
              </div>

              <div className="w-full h-px bg-linear-to-r from-transparent via-white/5 to-transparent my-2"></div>

              {/* Form Section */}
              <div className="flex flex-col gap-8 px-8 py-8">
                {/* Job Title Input */}
                <div className="flex flex-col gap-3">
                  <label className="text-xs font-semibold text-blue-200/70 uppercase tracking-widest pl-1">
                    Target Job Title
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-white/30 group-focus-within:text-blue-400 transition-colors">
                        work
                      </span>
                    </div>
                    <input
                      className="w-full bg-black/20 border border-white/5 rounded-xl py-4 pl-12 pr-4 text-white placeholder-white/20 focus:outline-none focus:border-blue-500/30 focus:ring-1 focus:ring-blue-500/30 focus:bg-black/40 transition-all font-medium backdrop-blur-sm"
                      placeholder="e.g. Senior Product Manager"
                      type="text"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                    />
                  </div>
                </div>

                {/* Difficulty and Duration Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Difficulty Slider */}
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-end">
                      <label className="text-xs font-semibold text-blue-200/70 uppercase tracking-widest pl-1">
                        Difficulty
                      </label>
                      <span className="text-[10px] font-bold text-blue-300 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20 tracking-wider">
                        {difficultyLabel}
                      </span>
                    </div>
                    <div className="relative py-2">
                      <input
                        className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer range-slider"
                        max="100"
                        min="1"
                        type="range"
                        value={difficulty}
                        onChange={(e) => setDifficulty(parseInt(e.target.value))}
                      />
                      <div className="flex justify-between mt-2 text-[10px] font-medium text-white/20 uppercase tracking-widest">
                        <span>Casual</span>
                        <span>Intense</span>
                      </div>
                    </div>
                  </div>

                  {/* Duration Selector */}
                  <div className="flex flex-col gap-4">
                    <label className="text-xs font-semibold text-blue-200/70 uppercase tracking-widest pl-1">
                      Duration
                    </label>
                    <div className="flex w-full bg-black/20 p-1 rounded-xl border border-white/5 backdrop-blur-sm">
                      <button
                        className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          duration === '15m'
                            ? 'text-white bg-white/10 shadow-sm border border-white/5 bg-linear-to-b from-white/10 to-transparent font-bold'
                            : 'text-white/40 hover:text-white hover:bg-white/5'
                        }`}
                        onClick={() => setDuration('15m')}
                        type="button"
                      >
                        15m
                      </button>
                      <button
                        className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          duration === '30m'
                            ? 'text-white bg-white/10 shadow-sm border border-white/5 bg-linear-to-b from-white/10 to-transparent font-bold'
                            : 'text-white/40 hover:text-white hover:bg-white/5'
                        }`}
                        onClick={() => setDuration('30m')}
                        type="button"
                      >
                        30m
                      </button>
                      <button
                        className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                          duration === '45m'
                            ? 'text-white bg-white/10 shadow-sm border border-white/5 bg-linear-to-b from-white/10 to-transparent font-bold'
                            : 'text-white/40 hover:text-white hover:bg-white/5'
                        }`}
                        onClick={() => setDuration('45m')}
                        type="button"
                      >
                        45m
                      </button>
                    </div>
                  </div>
                </div>

                {/* Focus Areas */}
                <div className="flex flex-col gap-3">
                  <label className="text-xs font-semibold text-blue-200/70 uppercase tracking-widest pl-1">
                    Focus Areas
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Technical', 'Behavioral', 'System Design', 'Leadership'].map((area) => {
                      const isSelected = focusAreas.includes(area);
                      return (
                        <button
                          key={area}
                          className={`group flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                            isSelected
                              ? 'border-blue-500/40 bg-blue-600/10 text-blue-100 shadow-[0_0_15px_-5px_rgba(37,99,235,0.2)]'
                              : 'border-white/5 bg-white/5 text-white/50 hover:text-white hover:bg-white/10 hover:border-white/10'
                          }`}
                          onClick={() => toggleFocusArea(area)}
                          type="button"
                        >
                          <span className={`material-symbols-outlined text-[18px] transition-all duration-300 ${
                            isSelected ? 'text-blue-400' : 'opacity-0 w-0 group-hover:opacity-50 group-hover:w-auto'
                          }`}>
                            {isSelected ? 'check' : 'add'}
                          </span>
                          {area}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Initialize Button */}
                <div className="pt-4">
                  <button
                    className="relative w-full overflow-hidden rounded-xl bg-blue-600 py-4 text-white font-bold text-lg shadow-[0_0_20px_-5px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_-5px_rgba(37,99,235,0.6)] transition-all hover:-translate-y-0.5 group border border-blue-500/30"
                    onClick={handleInitialize}
                    type="button"
                  >
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      Initialize Simulation
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </span>
                  </button>
                  <p className="text-center text-[10px] text-white/20 mt-4 uppercase tracking-widest font-medium">
                    Estimated Setup Time: ~15 seconds • AI Persona will adapt dynamically
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Next Button - Bottom Right */}
          <div className="w-full max-w-150 mt-6 flex justify-end">
            <button
              className="relative overflow-hidden rounded-xl bg-blue-600 px-8 py-3 text-white font-bold text-base border border-blue-500/30 hover:bg-blue-700 shadow-[0_0_20px_-5px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_-5px_rgba(37,99,235,0.6)] transition-all hover:-translate-y-0.5 group"
              onClick={onNext}
              type="button"
            >
              <span className="relative flex items-center justify-center gap-2">
                Next
                <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MockInterviewSetup;
