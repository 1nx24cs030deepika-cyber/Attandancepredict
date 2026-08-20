import React, { useState } from 'react';
import { 
  Calendar, 
  TrendingUp, 
  TrendingDown, 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  Sliders, 
  Sparkles,
  Zap,
  Target
} from 'lucide-react';
import { simulateScenario } from '../utils/attendanceCalculations';
import { soundManager } from '../utils/audio';

export default function ScenarioSimulator({ total, attended, required }) {
  const t = Number(total) || 0;
  const a = Number(attended) || 0;
  const r = Number(required) || 75;

  // Simulator state: upcoming total, planned to attend, planned to miss
  const [upcomingTotal, setUpcomingTotal] = useState(10);
  const [upcomingAttend, setUpcomingAttend] = useState(8);

  const upcomingMiss = Math.max(0, upcomingTotal - upcomingAttend);

  const handleTotalChange = (val) => {
    const safeVal = Math.max(1, parseInt(val, 10) || 1);
    setUpcomingTotal(safeVal);
    if (upcomingAttend > safeVal) {
      setUpcomingAttend(safeVal);
    }
  };

  const handleAttendChange = (val) => {
    const safeVal = Math.min(upcomingTotal, Math.max(0, parseInt(val, 10) || 0));
    setUpcomingAttend(safeVal);
  };

  // Quick preset shortcuts
  const handleQuickPreset = (totalClasses, attendRatio) => {
    soundManager.playClick();
    setUpcomingTotal(totalClasses);
    setUpcomingAttend(Math.round(totalClasses * attendRatio));
  };

  const simResult = simulateScenario(t, a, upcomingTotal, upcomingAttend, r);

  return (
    <div id="simulator" className="scroll-mt-24">
      <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-3xl relative overflow-hidden border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90 shadow-xl">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white dark:text-white light:text-slate-900">
                Future Attendance Predictor & Scenario Simulator
              </h2>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500 mt-1">
              "Plan Your Attendance" — Simulate upcoming weeks, mid-terms, and end-term classes to predict your standing.
            </p>
          </div>

          <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-semibold uppercase tracking-wider self-start sm:self-auto font-mono">
            Projection Engine
          </span>
        </div>

        {/* Quick Simulator Presets */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase text-slate-400 mr-1 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-cyan-400" /> Quick Plans:
          </span>
          <button
            onClick={() => handleQuickPreset(5, 1)}
            className="px-3 py-1 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white text-xs font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
          >
            Attend Next 5 (100%)
          </button>
          <button
            onClick={() => handleQuickPreset(10, 0.8)}
            className="px-3 py-1 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white text-xs font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
          >
            Next 10 (80% attend)
          </button>
          <button
            onClick={() => handleQuickPreset(20, 0.9)}
            className="px-3 py-1 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white text-xs font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-cyan-500/40 hover:text-cyan-400 transition-all"
          >
            Next 20 (90% attend)
          </button>
          <button
            onClick={() => handleQuickPreset(5, 0)}
            className="px-3 py-1 rounded-xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white text-xs font-medium text-slate-300 dark:text-slate-300 light:text-slate-700 border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:border-rose-500/40 hover:text-rose-400 transition-all"
          >
            Miss Next 5 (Vacation)
          </button>
        </div>

        {/* Interactive Controls & Projected Comparison Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Interactive Simulation Sliders & Inputs */}
          <div className="lg:col-span-6 space-y-6 p-6 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
            
            {/* Control 1: Upcoming Classes Scheduled */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-white dark:text-white light:text-slate-900">
                  Total Upcoming Classes Scheduled
                </label>
                <span className="font-mono font-bold text-base text-cyan-400">
                  {upcomingTotal} Classes
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={upcomingTotal}
                onChange={(e) => handleTotalChange(e.target.value)}
                className="w-full h-2 bg-slate-800 rounded-lg cursor-pointer accent-cyan-400"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>1 class</span>
                <span>25 classes</span>
                <span>50 classes</span>
              </div>
            </div>

            {/* Control 2: Planned to Attend */}
            <div className="space-y-2 pt-2 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-emerald-400">
                  Classes You Expect to Attend
                </label>
                <span className="font-mono font-bold text-base text-emerald-400">
                  {upcomingAttend} Present
                </span>
              </div>
              <input
                type="range"
                min="0"
                max={upcomingTotal}
                step="1"
                value={upcomingAttend}
                onChange={(e) => handleAttendChange(e.target.value)}
                className="w-full h-2 bg-slate-800 rounded-lg cursor-pointer accent-emerald-400"
              />
              <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                <span>Planned Attendance Rate:</span>
                <span className="font-mono font-bold text-emerald-400">
                  {((upcomingAttend / upcomingTotal) * 100).toFixed(0)}%
                </span>
              </div>
            </div>

            {/* Missed Classes Summary Row */}
            <div className="p-3.5 rounded-xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 flex items-center justify-between">
              <span className="text-xs font-semibold text-rose-400">Classes Planned to Miss:</span>
              <span className="font-mono font-bold text-sm text-rose-400">
                {upcomingMiss} Absent
              </span>
            </div>

          </div>

          {/* Right Column: Visual Comparison (Current vs Projected) */}
          <div className="lg:col-span-6 space-y-4">
            
            {/* Trajectory Comparison Card */}
            <div className={`p-6 sm:p-7 rounded-3xl border ${
              simResult.isPassing 
                ? 'bg-gradient-to-br from-emerald-950/20 to-cyan-950/20 border-emerald-500/30' 
                : 'bg-gradient-to-br from-rose-950/20 to-slate-900/40 border-rose-500/30'
            } shadow-xl relative overflow-hidden`}>
              
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono uppercase font-semibold text-slate-400">
                  Forecast Comparison
                </span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold font-mono border ${
                  simResult.delta >= 0 
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' 
                    : 'bg-rose-500/15 text-rose-400 border-rose-500/30'
                }`}>
                  {simResult.delta >= 0 ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5" />
                  )}
                  <span>{simResult.delta >= 0 ? `+${simResult.delta}%` : `${simResult.delta}%`}</span>
                </span>
              </div>

              {/* Big Side by Side Numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-11 items-center gap-4 py-3">
                
                {/* Current */}
                <div className="sm:col-span-5 text-center sm:text-left">
                  <span className="text-xs text-slate-400 font-semibold uppercase block">Current</span>
                  <div className="flex items-baseline justify-center sm:justify-start gap-1 mt-1">
                    <span className="font-display font-extrabold text-3xl sm:text-4xl text-white dark:text-white light:text-slate-900 font-mono">
                      {simResult.currentPct}%
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono block mt-0.5">
                    {a} / {t} classes
                  </span>
                </div>

                {/* Arrow */}
                <div className="sm:col-span-1 flex justify-center text-cyan-400">
                  <ArrowRight className="w-6 h-6 hidden sm:block" />
                  <div className="sm:hidden text-xs font-bold text-cyan-400">↓ BECOMES</div>
                </div>

                {/* Projected */}
                <div className="sm:col-span-5 text-center sm:text-right">
                  <span className="text-xs font-semibold uppercase block text-cyan-400">Projected</span>
                  <div className="flex items-baseline justify-center sm:justify-end gap-1 mt-1">
                    <span className={`font-display font-extrabold text-3xl sm:text-4xl font-mono ${
                      simResult.isPassing ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {simResult.projectedPct}%
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-mono block mt-0.5">
                    {simResult.newAttended} / {simResult.newTotal} classes
                  </span>
                </div>

              </div>

              {/* Progress Visual Bar */}
              <div className="mt-4 space-y-1.5">
                <div className="w-full h-3 bg-slate-900 dark:bg-slate-900 light:bg-slate-200 rounded-full overflow-hidden flex">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${Math.min(100, (simResult.newAttended / simResult.newTotal) * 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 font-medium">
                  <span>0%</span>
                  <span>Required: <strong>{r}%</strong></span>
                  <span>100%</span>
                </div>
              </div>

              {/* Result Summary Sentence */}
              <div className="mt-5 p-3.5 rounded-2xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-white border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center gap-2.5">
                {simResult.isPassing ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
                <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-700 leading-snug">
                  {simResult.isPassing ? (
                    <span>
                      🎉 <strong>Success:</strong> Following this plan will put you at <strong className="text-emerald-400">{simResult.projectedPct}%</strong>, safely exceeding your {r}% requirement!
                    </span>
                  ) : (
                    <span>
                      ⚠️ <strong>Warning:</strong> Under this plan, you will stand at <strong className="text-rose-400">{simResult.projectedPct}%</strong>, which is still below the {r}% requirement. You need to attend more classes.
                    </span>
                  )}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
