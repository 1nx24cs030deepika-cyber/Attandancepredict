import React from 'react';
import { 
  Calculator, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  CheckCircle2,
  BookOpen
} from 'lucide-react';
import CircularGauge from './CircularGauge';
import { soundManager } from '../utils/audio';

export default function Hero({ onSelectPreset }) {
  const handleScrollTo = (id) => {
    soundManager.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const presets = [
    { label: '⚠️ At Risk (68%)', total: 50, attended: 34, missed: 16, required: 75, desc: 'Needs 8 classes' },
    { label: '🟢 Safe Buffer (84%)', total: 50, attended: 42, missed: 8, required: 75, desc: 'Can miss 6 classes' },
    { label: '🟡 Boundary Line (75%)', total: 40, attended: 30, missed: 10, required: 75, desc: '0 margin' },
    { label: '🚀 High Achiever (92%)', total: 60, attended: 55, missed: 5, required: 80, desc: '9 safe bunks' },
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24">
      {/* Background Decorative Glow Blobs */}
      <div className="gradient-blob bg-indigo-600/25 w-96 h-96 -top-20 -left-20" />
      <div className="gradient-blob bg-purple-600/20 w-[30rem] h-[30rem] top-1/3 -right-20" />
      <div className="gradient-blob bg-cyan-500/15 w-80 h-80 bottom-0 left-1/3" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Action CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Tag Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 dark:bg-indigo-500/10 light:bg-indigo-50 border border-indigo-500/20 text-indigo-400 dark:text-indigo-400 light:text-indigo-600 text-xs font-semibold uppercase tracking-wider animate-float">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart Academic Attendance Intelligence</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white dark:text-white light:text-slate-900 leading-[1.1]">
              Attendance,{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Made Simple.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 dark:text-slate-300 light:text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Track your attendance, predict where you'll stand, and know exactly how many classes you need to attend.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={() => handleScrollTo('calculator')}
                className="group flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all focus:outline-none"
              >
                <Calculator className="w-5 h-5" />
                <span>Calculate Attendance</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleScrollTo('subjects')}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white/90 hover:bg-slate-800 text-slate-200 dark:text-slate-200 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-300 font-semibold text-sm sm:text-base hover:scale-[1.02] active:scale-[0.98] transition-all focus:outline-none"
              >
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>Manage Subjects</span>
              </button>

              <button
                onClick={() => handleScrollTo('simulator')}
                className="flex items-center gap-2 px-4 py-3.5 rounded-xl text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900 text-sm font-semibold hover:bg-slate-800/40 rounded-xl transition-all"
              >
                <TrendingUp className="w-4 h-4 text-purple-400" />
                <span>Future Simulator</span>
              </button>
            </div>

            {/* Quick Demo Presets */}
            <div className="pt-4 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-center lg:justify-start gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Try Instant 1-Click Scenarios:</span>
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {presets.map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => {
                      soundManager.playClick();
                      onSelectPreset(preset);
                      handleScrollTo('calculator');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-100 hover:bg-indigo-600/20 text-xs font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-300 hover:border-indigo-500/40 transition-all hover:scale-105"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Visual Showcase Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl glass-panel relative shadow-2xl shadow-indigo-950/40 border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90">
              
              {/* Card Header Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-medium text-slate-400">LIVE PREVIEW</span>
                </div>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  Target: 75%
                </span>
              </div>

              {/* Gauge */}
              <div className="py-2 flex justify-center">
                <CircularGauge 
                  percentage={75.0} 
                  required={75} 
                  status="safe" 
                  size={210} 
                  strokeWidth={14} 
                />
              </div>

              {/* Live Preview Metrics */}
              <div className="mt-5 grid grid-cols-3 gap-2 text-center pt-4 border-t border-slate-800/70 dark:border-slate-800/70 light:border-slate-200">
                <div className="p-2 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 block">Conducted</span>
                  <span className="font-mono text-sm sm:text-base font-bold text-white dark:text-white light:text-slate-900">40</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50">
                  <span className="text-[10px] uppercase font-semibold text-emerald-400 block">Attended</span>
                  <span className="font-mono text-sm sm:text-base font-bold text-emerald-400">30</span>
                </div>
                <div className="p-2 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50">
                  <span className="text-[10px] uppercase font-semibold text-rose-400 block">Missed</span>
                  <span className="font-mono text-sm sm:text-base font-bold text-rose-400">10</span>
                </div>
              </div>

              {/* Insight Pill */}
              <div className="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2 text-xs text-emerald-300 dark:text-emerald-300 light:text-emerald-700">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
                <span>You're currently meeting the 75% requirement.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
