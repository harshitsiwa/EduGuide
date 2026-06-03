import React, { useState } from 'react';
import { Compass, Mail, Send } from 'lucide-react';

export const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="w-full bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        
        {/* About column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading text-xl font-bold bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan bg-clip-text text-transparent">
              EduGuide<span className="text-brand-cyan text-glow">.ai</span>
            </span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            AI-powered curriculum streams matching, careers roadmapping, entrance exam alerts, and comprehensive cutoff predictive data analytics.
          </p>
          <div className="flex gap-4 mt-2">
            {/* Twitter/X Inline SVG */}
            <a href="#" className="hover:text-brand-cyan transition-colors" aria-label="Twitter">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {/* LinkedIn Inline SVG */}
            <a href="#" className="hover:text-brand-cyan transition-colors" aria-label="LinkedIn">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
              </svg>
            </a>
            {/* GitHub Inline SVG */}
            <a href="#" className="hover:text-brand-cyan transition-colors" aria-label="GitHub">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.527-10-10-10z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-3 text-sm">
          <h4 className="font-heading font-semibold text-slate-100 text-base mb-1">Explore Platform</h4>
          <a href="#" className="hover:text-brand-cyan transition-colors">Stream Assessment Quiz</a>
          <a href="#" className="hover:text-brand-cyan transition-colors">Interactive Roadmaps</a>
          <a href="#" className="hover:text-brand-cyan transition-colors">Entrance Exam Portal</a>
          <a href="#" className="hover:text-brand-cyan transition-colors">College Cutoffs Database</a>
        </div>

        {/* Support Column */}
        <div className="flex flex-col gap-3 text-sm">
          <h4 className="font-heading font-semibold text-slate-100 text-base mb-1">Company & Help</h4>
          <a href="#" className="hover:text-brand-cyan transition-colors">About Team</a>
          <a href="#" className="hover:text-brand-cyan transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-cyan transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-brand-cyan transition-colors">Developer API Docs</a>
        </div>

        {/* Newsletter subscription */}
        <div className="flex flex-col gap-3">
          <h4 className="font-heading font-semibold text-slate-100 text-base mb-1">Weekly Guidance Insights</h4>
          <p className="text-sm text-slate-400">
            Subscribe to receive top exam dates, college list reviews, and expert counseling tips directly.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2 mt-2 relative">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800 text-slate-200 border border-slate-700 text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
            />
            <button
              type="submit"
              className="px-4 rounded-xl bg-gradient-to-r from-brand-indigo to-brand-purple text-white shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
              aria-label="Subscribe"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          {subscribed && (
            <p className="text-xs text-brand-cyan animate-pulse mt-1 font-semibold">
              Thank you! Check your inbox for confirmation.
            </p>
          )}
        </div>

      </div>

      {/* Copyright border */}
      <div className="max-w-7xl mx-auto px-6 border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>© 2026 EduGuide.ai. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Made for portfolios, startups and hackathons with <span className="text-red-500">❤</span>
        </p>
      </div>
    </footer>
  );
};
