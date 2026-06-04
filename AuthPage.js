import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { Mail, Lock, Eye, EyeOff, Compass, ArrowLeft, Sparkles } from 'lucide-react';

export const AuthPage = () => {
  const { loginUser, setActivePage } = useContext(AppContext);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !fullName)) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    
    // Simulate login and redirect
    loginUser(email, password);
  };

  return (
    <div className="w-full min-h-[90vh] flex items-center justify-center p-6 bg-slate-50 dark:bg-brand-dark relative overflow-hidden">
      
      {/* Decorative Blobs */}
      <div className="absolute top-20 left-1/4 w-72 h-72 rounded-full bg-brand-indigo/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 rounded-full bg-brand-cyan/15 blur-[120px] pointer-events-none" />

      {/* Main split-screen container */}
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-2xl bg-white dark:bg-brand-darker border border-slate-200 dark:border-white/5 relative z-10 min-h-[550px]">
        
        {/* Left Side: Illustration / Branding Panel */}
        <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-cyan p-10 flex-col justify-between text-left text-white relative">
          
          {/* Top Info */}
          <div className="flex flex-col gap-6 relative z-10">
            <div 
              className="flex items-center gap-2 cursor-pointer w-fit"
              onClick={() => setActivePage('landing')}
            >
              <ArrowLeft className="w-5 h-5 text-white hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-semibold">Back to Home</span>
            </div>
            
            <div className="flex items-center gap-2 mt-4">
              <div className="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center">
                <Compass className="w-5 h-5 text-white animate-spin-slow" />
              </div>
              <span className="font-heading text-xl font-bold tracking-tight">EduGuide.ai</span>
            </div>
          </div>

          {/* Core Visual Quote */}
          <div className="flex flex-col gap-4 relative z-10">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-glow">
              <Sparkles className="w-5 h-5 text-cyan-200 animate-pulse" />
            </div>
            <h3 className="font-heading text-2xl font-bold leading-snug">
              Unlock Your Potential with Personalized AI Pathways
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed max-w-[280px]">
              Join thousands of students mapping exam trackers, predicting cutoff statistics, and analyzing stream competencies.
            </p>
          </div>

          {/* Mini Mock Student Success badge */}
          <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-2.5 relative z-10">
            <div className="w-7 h-7 rounded-full bg-cyan-300 flex items-center justify-center text-brand-dark text-xs font-bold shadow">
              ✓
            </div>
            <div className="text-left">
              <p className="text-[10px] font-bold text-slate-100 uppercase tracking-wider">Join Platform</p>
              <p className="text-[11px] text-slate-200">100% Free for Hackathons</p>
            </div>
          </div>

          {/* Background Overlay mesh */}
          <div className="absolute inset-0 bg-slate-950/10 z-0"></div>

        </div>

        {/* Right Side: Authentication Form Card */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center text-left bg-white dark:bg-brand-dark">
          
          <div className="max-w-md w-full mx-auto flex flex-col gap-6">
            
            {/* Header titles */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                {isSignUp ? 'Create your Account' : 'Welcome Back'}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                {isSignUp ? 'Get access to dynamic quiz charts and roadmaps.' : 'Enter your credentials to access your student dashboard.'}
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-xs font-bold text-red-500 animate-pulse">
                {error}
              </div>
            )}

            {/* Social logins */}
            <div className="grid grid-cols-2 gap-4">
              <button 
                type="button" 
                onClick={() => loginUser('google@eduguide.ai')}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-brand-slateLight/50 bg-slate-50 dark:bg-white/5 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-brand-slateLight/30 active:scale-95 transition-all text-slate-700 dark:text-slate-300"
              >
                <svg className="w-4 h-4 text-red-500 fill-current" viewBox="0 0 24 24">
                  <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.859-3.579-7.859-7.993 0-4.414 3.53-7.993 7.859-7.993 2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C18.155 2.242 15.482 1 12.24 1 6.05 1 1 6.05 1 12.24s5.05 11.24 11.24 11.24c6.457 0 10.747-4.537 10.747-10.914 0-.734-.08-1.284-.175-1.284H12.24z"/>
                </svg> Google
              </button>
              <button 
                type="button" 
                onClick={() => loginUser('github@eduguide.ai')}
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-slate-200 dark:border-brand-slateLight/50 bg-slate-50 dark:bg-white/5 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-brand-slateLight/30 active:scale-95 transition-all text-slate-700 dark:text-slate-300"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.527-10-10-10z"/>
                </svg> GitHub
              </button>
            </div>

            {/* Separator */}
            <div className="flex items-center gap-3">
              <hr className="flex-1 border-slate-200 dark:border-slate-800" />
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Or continue with</span>
              <hr className="flex-1 border-slate-200 dark:border-slate-800" />
            </div>

            {/* Main Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Full Name input (Signup only) */}
              {isSignUp && (
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-brand-slateLight/10 text-sm focus:outline-none focus:border-brand-purple dark:text-white transition-colors"
                    />
                    <Sparkles className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              )}

              {/* Email Input */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="e.g. student@eduguide.ai"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-brand-slateLight/10 text-sm focus:outline-none focus:border-brand-purple dark:text-white transition-colors"
                  />
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Password</label>
                  {!isSignUp && (
                    <span className="text-[10px] font-bold text-brand-indigo dark:text-brand-cyan hover:underline cursor-pointer">
                      Forgot Password?
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-brand-slateLight/10 text-sm focus:outline-none focus:border-brand-purple dark:text-white transition-colors"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-slate-200 dark:hover:bg-brand-slateLight/50 text-slate-400 dark:text-slate-300"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit button */}
              <Button type="submit" variant="primary" size="md" className="w-full mt-2">
                {isSignUp ? 'Sign Up' : 'Log In'}
              </Button>

            </form>

            {/* Toggle login vs signup */}
            <div className="text-center text-sm text-slate-500 dark:text-slate-400">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"} {' '}
              <span 
                onClick={() => setIsSignUp(!isSignUp)}
                className="font-bold text-brand-indigo dark:text-brand-cyan hover:underline cursor-pointer"
              >
                {isSignUp ? 'Log In' : 'Sign Up'}
              </span>
            </div>

            {/* Back button (Mobile only) */}
            <div 
              className="lg:hidden flex items-center justify-center gap-1.5 cursor-pointer text-xs font-semibold text-slate-500"
              onClick={() => setActivePage('landing')}
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
