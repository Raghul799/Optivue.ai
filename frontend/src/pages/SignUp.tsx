import React, { useState } from 'react';

interface SignUpProps {
  onLogin?: () => void;
  onNext?: () => void;
}

const SignUp: React.FC<SignUpProps> = ({ onLogin, onNext }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Sign up submitted:', { fullName, email, password, agreeTerms });
    onNext?.();
  };

  return (
    <div className="relative flex h-screen w-full items-center justify-center p-4 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 bg-[#101922]">
        {/* Grid Pattern Background */}
        <div className="absolute inset-0 bg-grid-pattern"></div>
        
        {/* Radial Gradient Mesh */}
        <div className="absolute inset-0 bg-linear-to-br from-[#0a101f] via-[#111827] to-[#000000] opacity-50"></div>
        
        {/* Animated Glowing Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#137fec]/20 rounded-full blur-[100px] animate-blob z-0"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-[#137fec]/10 rounded-full blur-[100px] animate-blob animation-delay-2000 z-0"></div>
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-[#137fec]/10 via-transparent to-transparent opacity-50"></div>
      </div>

      {/* Glass Card */}
      <div className="relative z-10 w-full max-w-110 rounded-2xl p-8 sm:p-10 flex flex-col gap-6 bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl ring-1 ring-black/5">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center gap-2 mb-2">
          <div className="flex items-center gap-2 text-white mb-3">
            <div className="flex items-center justify-center size-12 rounded-lg overflow-hidden">
              <img src="/Logo.png" alt="Optivue.ai Logo" className="w-full h-full object-contain" />
            </div>
            <h2 className="text-xl font-bold tracking-tight">Optivue.ai</h2>
          </div>
          <h1 className="text-[28px] leading-tight font-extrabold tracking-tight text-white">Unlock AI Vision</h1>
          <p className="text-slate-400 text-sm font-medium leading-relaxed">Join thousands of teams optimizing their workflow.</p>
        </div>

        {/* Google Sign Up Button */}
        <button
          type="button"
          className="group flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-11 px-4 bg-[#283039]/80 hover:bg-[#323b46] transition-all duration-200 text-white gap-3 border border-white/5 shadow-sm hover:shadow-md"
        >
          <div className="w-5 h-5 bg-white rounded-full p-0.5 flex items-center justify-center">
            <svg className="w-full h-full" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" fill="#FFC107"></path>
              <path d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" fill="#FF3D00"></path>
              <path d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.221,0-9.652-3.342-11.303-8l-6.571,4.819C9.656,39.663,16.318,44,24,44z" fill="#4CAF50"></path>
              <path d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" fill="#1976D2"></path>
            </svg>
          </div>
          <span className="text-sm font-bold tracking-wide">Sign up with Google</span>
        </button>

        {/* Divider */}
        <div className="relative flex py-1 items-center">
          <div className="grow border-t border-slate-700/60"></div>
          <span className="shrink-0 mx-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Or</span>
          <div className="grow border-t border-slate-700/60"></div>
        </div>

        {/* Sign Up Form */}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Full Name Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider pl-1" htmlFor="fullname">
              Full Name
            </label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#137fec] transition-colors text-[20px]">
                person
              </span>
              <input
                className="flex w-full rounded-xl border border-[#3b4754] bg-[#1c2127]/60 pl-10 pr-4 h-11 text-white placeholder:text-[#9dabb9] focus:border-[#137fec] focus:ring-1 focus:ring-[#137fec] focus:outline-none transition-all text-sm font-medium"
                id="fullname"
                placeholder="Enter your full name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          </div>

          {/* Email Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider pl-1" htmlFor="email">
              Work Email
            </label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#137fec] transition-colors text-[20px]">
                mail
              </span>
              <input
                className="flex w-full rounded-xl border border-[#3b4754] bg-[#1c2127]/60 pl-10 pr-4 h-11 text-white placeholder:text-[#9dabb9] focus:border-[#137fec] focus:ring-1 focus:ring-[#137fec] focus:outline-none transition-all text-sm font-medium"
                id="email"
                placeholder="name@company.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider pl-1" htmlFor="password">
              Password
            </label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#137fec] transition-colors text-[20px]">
                lock
              </span>
              <input
                className="flex w-full rounded-xl border border-[#3b4754] bg-[#1c2127]/60 pl-10 pr-11 h-11 text-white placeholder:text-[#9dabb9] focus:border-[#137fec] focus:ring-1 focus:ring-[#137fec] focus:outline-none transition-all text-sm font-medium"
                id="password"
                placeholder="Create a password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors cursor-pointer flex items-center justify-center"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {/* Terms Checkbox */}
          <label className="flex items-start gap-3 mt-1 cursor-pointer group select-none">
            <div className="relative flex items-center pt-0.5">
              <input
                className="peer h-4 w-4 appearance-none rounded border border-slate-600 bg-[#1c2127] checked:bg-[#137fec] checked:border-[#137fec] focus:ring-1 focus:ring-[#137fec]/50 transition-all cursor-pointer"
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              <span className="material-symbols-outlined absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-[14px] opacity-0 peer-checked:opacity-100 pointer-events-none font-bold">
                check
              </span>
            </div>
            <span className="text-xs text-slate-400 font-medium leading-tight group-hover:text-slate-300 transition-colors">
              I agree to the <a className="text-[#137fec] hover:text-blue-400 hover:underline" href="#">Terms of Service</a> and <a className="text-[#137fec] hover:text-blue-400 hover:underline" href="#">Privacy Policy</a>.
            </span>
          </label>

          {/* Submit Button */}
          <button
            className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-xl h-11 px-6 bg-[#137fec] hover:bg-blue-600 active:bg-blue-700 text-white text-sm font-bold shadow-[0_0_20px_rgba(19,127,236,0.4)] hover:shadow-[0_0_25px_rgba(19,127,236,0.6)] transition-all duration-300 transform active:scale-[0.99]"
            type="submit"
          >
            Create Account
          </button>
        </form>

        {/* Footer */}
        <div className="flex justify-center pt-2">
          <p className="text-sm text-slate-400">
            Already have an account?{' '}
            <button 
              className="text-[#137fec] font-bold hover:text-blue-400 hover:underline transition-all ml-1" 
              onClick={onLogin}
              type="button"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
