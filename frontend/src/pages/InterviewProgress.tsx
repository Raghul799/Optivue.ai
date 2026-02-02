import React, { useState, useEffect } from 'react';

interface InterviewProgressProps {
  onQuitInterview?: () => void;
  onFinishAnswer?: () => void;
}

const InterviewProgress: React.FC<InterviewProgressProps> = ({ onQuitInterview, onFinishAnswer }) => {
  const [currentQuestion] = useState(2);
  const [totalQuestions] = useState(5);
  const [elapsedTime, setElapsedTime] = useState(105); // 1:45 in seconds
  const [totalTime] = useState(180); // 3:00 in seconds
  const [isMuted, setIsMuted] = useState(false);

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prev => {
        if (prev >= totalTime) {
          clearInterval(timer);
          return totalTime;
        }
        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [totalTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0B1120]">
      {/* Background Effects - Same as Login */}
      <div className="absolute inset-0 z-0 bg-grid-pattern"></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] from-[#1e293b] via-[#0f172a] to-[#020617]"></div>
      <div className="absolute top-[-10%] left-[20%] h-125 w-125 rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen animate-pulse duration-4000"></div>
      <div className="absolute bottom-[-10%] right-[10%] h-150 w-150 rounded-full bg-indigo-900/20 blur-[140px] mix-blend-screen"></div>
      <div className="absolute top-[40%] left-[-10%] h-100 w-100 rounded-full bg-purple-900/10 blur-[100px] mix-blend-overlay"></div>
      <div className="absolute inset-0 z-0 bg-noise pointer-events-none opacity-[0.03]"></div>

      {/* Main Layout Container */}
      <div className="relative z-10 flex flex-col h-screen max-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between px-8 py-5 border-b border-white/5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center size-10 rounded-lg overflow-hidden">
              <img src="/Logo.png" alt="Optivue.ai Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-white text-xl font-bold tracking-tight">Optivue.ai</h2>
          </div>

          {/* Progress Steps */}
          <div className="hidden md:flex items-center gap-4 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <span className="text-xs font-medium text-white/50 uppercase tracking-wider">
              Question {currentQuestion} of {totalQuestions}
            </span>
            <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 shadow-glow transition-all duration-500" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>

          <button 
            onClick={onQuitInterview}
            className="group flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/5 transition-colors text-white/70 hover:text-white text-sm font-medium"
          >
            <span>Quit Interview</span>
            <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-0.5">logout</span>
          </button>
        </header>

        {/* Main Content Stage */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 w-full">
          {/* Central Glass Card */}
          <div className="w-full max-w-4xl bg-white/8 backdrop-blur-xl border border-white/20 rounded-2xl shadow-glass flex flex-col items-center p-8 md:p-12 relative overflow-hidden">
            {/* Top Glow Line */}
            <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>

            {/* Live Indicator */}
            <div className="absolute top-6 left-6 flex items-center gap-2">
              <div className="size-2 rounded-full bg-red-500 animate-pulse"></div>
              <span className="text-xs font-bold text-red-400 uppercase tracking-widest">Rec</span>
            </div>

            {/* Timer Top Right */}
            <div className="absolute top-6 right-6">
              <div className="flex items-center gap-2 bg-black/40 border border-white/10 px-3 py-1.5 rounded-lg">
                <span className="material-symbols-outlined text-white/50 text-base">timer</span>
                <span className="text-sm font-mono text-white tabular-nums">{formatTime(elapsedTime)}</span>
                <span className="text-xs text-white/40">/ {formatTime(totalTime)}</span>
              </div>
            </div>

            {/* Content Area */}
            <div className="w-full max-w-2xl text-center mt-8 mb-10">
              <h1 className="text-3xl md:text-4xl font-bold leading-tight text-white mb-4 drop-shadow-sm">
                Tell us about a time you had to lead a team through a difficult challenge.
              </h1>
              <p className="text-lg text-white/60 font-light">
                Think about the <span className="text-blue-400 font-normal">STAR method</span> (Situation, Task, Action, Result).
              </p>
            </div>

            {/* Dynamic Area: Waveform & Cam Preview */}
            <div className="w-full max-w-lg flex flex-col items-center gap-8 mb-4">
              {/* Simulated User Camera Feed */}
              <div className="relative w-full aspect-video md:h-48 md:w-auto bg-black rounded-xl overflow-hidden border border-white/10 shadow-2xl">
                {/* Placeholder Background */}
                <div className="absolute inset-0 bg-linear-to-br from-gray-800 via-gray-900 to-black opacity-80"></div>
                
                {/* Silhouette / Placeholder Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white/10 text-6xl">person</span>
                </div>

                {/* Audio Visualizer Overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-1/2 flex items-end justify-center gap-1 pb-4 px-8">
                  {[10, 12, 6, 16, 10, 14, 8, 4, 12, 20, 10, 6, 12, 8, 16, 10, 5].map((height, index) => (
                    <div
                      key={index}
                      className="visualizer-bar w-1.5 bg-blue-500 rounded-full"
                      style={{
                        height: `${height * 4}px`,
                        animation: `sound-wave ${0.8 + (index % 5) * 0.1}s ease-in-out infinite`
                      }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Action Dock */}
        <footer className="w-full flex justify-center pb-8 pt-4 px-6 z-20">
          <div className="flex items-center gap-4 bg-white/8 backdrop-blur-xl border border-white/20 p-2 rounded-2xl shadow-2xl">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="size-12 flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-colors"
              title="Mute Microphone"
            >
              <span className="material-symbols-outlined">
                {isMuted ? 'mic_off' : 'mic'}
              </span>
            </button>

            <button 
              className="size-12 flex items-center justify-center rounded-xl text-white hover:bg-white/10 transition-colors"
              title="Pause Interview"
            >
              <span className="material-symbols-outlined">pause_circle</span>
            </button>

            <div className="w-px h-8 bg-white/10 mx-1"></div>

            <button 
              onClick={onFinishAnswer}
              className="h-12 px-6 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-xl shadow-glow transition-all flex items-center gap-2 group"
            >
              <span>Finish Answer</span>
              <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
        </footer>
      </div>

      <style>{`
        @keyframes sound-wave {
          0%, 100% { 
            height: 10%; 
            opacity: 0.3; 
          }
          50% { 
            height: 80%; 
            opacity: 1; 
            box-shadow: 0 0 10px #3b82f6; 
          }
        }
      `}</style>
    </div>
  );
};

export default InterviewProgress;
