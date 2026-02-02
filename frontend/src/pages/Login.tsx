import React, { useState } from 'react';

interface LoginProps {
  onSignUp?: () => void;
  onNext?: () => void;
}

const Login: React.FC<LoginProps> = ({ onSignUp, onNext }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login submitted:', { email, password });
  };

  return (
    <div className="relative flex h-screen w-full items-center justify-center p-4 overflow-hidden bg-[#0B1120]">
      {/* Background Effects - Updated to match MockInterviewSetup */}
      <div className="absolute inset-0 z-0 bg-grid-pattern"></div>
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top,var(--tw-gradient-stops))] from-[#1e293b] via-[#0f172a] to-[#020617]"></div>
      <div className="absolute top-[-10%] left-[20%] h-125 w-125 rounded-full bg-blue-600/20 blur-[120px] mix-blend-screen animate-pulse duration-4000"></div>
      <div className="absolute bottom-[-10%] right-[10%] h-150 w-150 rounded-full bg-indigo-900/20 blur-[140px] mix-blend-screen"></div>
      <div className="absolute top-[40%] left-[-10%] h-100 w-100 rounded-full bg-purple-900/10 blur-[100px] mix-blend-overlay"></div>
      <div className="absolute inset-0 z-0 bg-noise pointer-events-none opacity-[0.03]"></div>

      {/* Glassmorphism Card - Updated for better transparency */}
      <div className="relative z-10 w-full max-w-110 flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-linear-to-b from-white/8 to-white/5 p-8 shadow-glass backdrop-blur-xl ring-1 ring-black/5">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <div className="mb-2 flex items-center gap-3 text-white">
            <div className="flex items-center justify-center size-12 rounded-lg overflow-hidden">
              <img src="/Logo.png" alt="Optivue.ai Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-white">Optivue.ai</h2>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Welcome Back</h1>
          <p className="text-sm font-medium text-gray-400">Access your intelligent workspace</p>
        </div>

        {/* Login Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Email Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none text-gray-300" htmlFor="email">
              Email Address
            </label>
            <div className="relative">
              <input
                className="block w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 shadow-sm transition-all focus:border-[#137fec] focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-[#137fec]"
                id="email"
                placeholder="name@company.com"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <span className="material-symbols-outlined absolute right-3 top-3 text-[20px] text-gray-500">
                mail
              </span>
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium leading-none text-gray-300" htmlFor="password">
                Password
              </label>
              <a className="text-xs font-medium text-[#137fec] hover:text-blue-400 hover:underline" href="#">
                Forgot Password?
              </a>
            </div>
            <div className="relative group">
              <input
                className="block w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 pr-10 text-sm text-white placeholder-gray-500 shadow-sm transition-all focus:border-[#137fec] focus:bg-white/10 focus:outline-none focus:ring-1 focus:ring-[#137fec]"
                id="password"
                placeholder="••••••••"
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                className="absolute right-3 top-3 text-gray-500 hover:text-white transition-colors cursor-pointer"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            className="mt-2 flex w-full items-center justify-center rounded-lg bg-[#137fec] py-3 text-sm font-bold text-white shadow-lg shadow-[#137fec]/25 transition-all hover:bg-blue-600 hover:shadow-[#137fec]/40 hover:scale-[1.02] active:scale-[0.98]"
            type="submit"
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center py-2">
          <div className="grow border-t border-white/10"></div>
          <span className="mx-4 shrink-0 text-xs text-gray-500 uppercase tracking-wider font-semibold">
            Or continue with
          </span>
          <div className="grow border-t border-white/10"></div>
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 hover:border-white/20"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.0003 20.45C16.667 20.45 20.5836 17.2917 20.5836 12.75C20.5836 12.2167 20.5 11.725 20.375 11.25H12.0003V14.5H16.8253C16.6003 15.6583 15.2253 17.2917 12.0003 17.2917C9.33363 17.2917 7.08362 15.4833 6.27529 13.0667C6.06696 12.4583 5.95862 11.8167 5.95862 11.125C5.95862 10.4333 6.06696 9.79167 6.27529 9.18334C7.08362 6.76667 9.33363 4.95834 12.0003 4.95834C13.5086 4.95834 14.867 5.48334 15.9253 6.35001L18.342 3.93334C16.667 2.36667 14.467 1.375 12.0003 1.375C7.23363 1.375 3.12528 4.38334 1.57529 8.65001C0.291953 12.1667 1.57529 16.1417 4.67529 18.9167C6.63363 20.6583 9.22529 21.625 12.0003 21.625C12.0003 21.625 12.0003 20.45 12.0003 20.45Z" fill="white"></path>
            </svg>
            Google
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 hover:border-white/20"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.477 2 12C2 16.418 5.009 20.125 9.006 21.438C9.506 21.529 9.688 21.222 9.688 20.962C9.688 20.729 9.68 19.969 9.675 19.108C6.906 19.643 6.223 18.423 6.044 17.915C5.943 17.63 5.46 16.75 5.034 16.516C4.685 16.324 4.185 15.857 5.029 15.842C5.819 15.828 6.384 16.571 6.571 16.87C7.513 18.484 9.033 18.018 9.632 17.747C9.727 17.065 10.001 16.599 10.304 16.335C7.946 16.067 5.467 15.156 5.467 11.088C5.467 9.93 5.881 8.986 6.565 8.243C6.456 7.976 6.096 6.892 6.669 5.45C6.669 5.45 7.561 5.163 9.591 6.538C10.439 6.302 11.348 6.185 12.253 6.181C13.157 6.185 14.066 6.302 14.915 6.538C16.944 5.163 17.835 5.45 17.835 5.45C18.409 6.892 18.05 7.976 17.941 8.243C18.627 8.986 19.038 9.93 19.038 11.088C19.038 15.167 16.555 16.063 14.185 16.326C14.561 16.65 14.896 17.289 14.896 18.267C14.896 19.667 14.884 20.795 14.884 20.962C14.884 21.226 15.063 21.536 15.571 21.437C19.566 20.122 22.571 16.417 22.571 11.999C22.571 6.477 18.094 2 12.571 2H12Z"
                fill="white"
                fillRule="evenodd"
              ></path>
            </svg>
            GitHub
          </button>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm text-gray-400">
            Don't have an account?{' '}
            <button 
              className="font-medium text-white transition-colors hover:text-[#137fec] hover:underline" 
              onClick={onSignUp}
              type="button"
            >
              Sign up
            </button>
          </p>
        </div>

        {/* Next Button */}
        <div className="flex justify-end pt-2">
          <button
            onClick={onNext}
            className="group flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#137fec] hover:bg-blue-600 text-white text-sm font-bold transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#137fec]/25"
            type="button"
          >
            <span>Next</span>
            <svg className="group-hover:translate-x-1 transition-transform" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
