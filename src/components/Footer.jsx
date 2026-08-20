import React from 'react';
import { CheckCircle2, ShieldCheck, Heart, Sparkles, ArrowUp } from 'lucide-react';
import { soundManager } from '../utils/audio';

export default function Footer() {
  const scrollToTop = () => {
    soundManager.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-20 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Tagline */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-500 flex items-center justify-center shadow-md shadow-indigo-500/20">
                <CheckCircle2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                AttendIQ
              </span>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-600 max-w-sm leading-relaxed">
              The intelligent student attendance calculator, bunk optimizer, and predictive academic planner. Built with mathematical accuracy and modern design.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400/90 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% Client-side & Private. Your academic records stay on your device.</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700">
              Quick Features
            </h4>
            <ul className="space-y-2 text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
              <li><a href="#calculator" className="hover:text-indigo-400 transition-colors">Core Calculator</a></li>
              <li><a href="#recovery" className="hover:text-indigo-400 transition-colors">Bunk Recovery Engine</a></li>
              <li><a href="#bunks" className="hover:text-indigo-400 transition-colors">Safe Bunk Margin</a></li>
              <li><a href="#simulator" className="hover:text-indigo-400 transition-colors">Future Predictor</a></li>
              <li><a href="#subjects" className="hover:text-indigo-400 transition-colors">Subject Tracker</a></li>
            </ul>
          </div>

          {/* Col 3: Academic Resources & Formulas */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700">
              Resources
            </h4>
            <ul className="space-y-2 text-sm text-slate-400 dark:text-slate-400 light:text-slate-600">
              <li><a href="#formulas" className="hover:text-indigo-400 transition-colors">Mathematical Formulas</a></li>
              <li><a href="#calculator" className="hover:text-indigo-400 transition-colors">75% Criteria Guide</a></li>
              <li><a href="#calculator" className="hover:text-indigo-400 transition-colors">80% & 85% Target Planner</a></li>
            </ul>

            <button
              onClick={scrollToTop}
              className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-300 text-xs font-semibold text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-white hover:border-indigo-500 transition-all"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} AttendIQ. Designed with precision for college students everywhere.</p>
          <div className="flex items-center gap-1">
            <span>Crafted for student productivity</span>
            <Sparkles className="w-3 h-3 text-amber-400" />
          </div>
        </div>
      </div>
    </footer>
  );
}
