import React from 'react';
import { 
  Zap, 
  AlertTriangle, 
  ShieldCheck, 
  Sparkles, 
  Umbrella, 
  HelpCircle,
  TrendingDown,
  Info
} from 'lucide-react';
import { calculateBunksAllowed } from '../utils/attendanceCalculations';

export default function BunkPlanner({ total, attended, required }) {
  const t = Number(total) || 0;
  const a = Number(attended) || 0;
  const r = Number(required) || 75;

  const bunks = calculateBunksAllowed(t, a, r);
  const currentPct = t > 0 ? (a / t) * 100 : 0;
  const isPassing = currentPct >= r;

  // Compute what percentage attendance would become after missing all allowed bunks
  const afterBunkTotal = t + bunks.allowed;
  const afterBunkPct = afterBunkTotal > 0 ? ((a / afterBunkTotal) * 100).toFixed(2) : 0;

  return (
    <div id="bunks" className="scroll-mt-24">
      <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-3xl relative overflow-hidden border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90 shadow-xl">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <Umbrella className="w-5 h-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white dark:text-white light:text-slate-900">
                How Many Classes Can I Safely Miss?
              </h2>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500 mt-1">
              Bunk Allowance: Know your safe margin before dipping below your required attendance criteria.
            </p>
          </div>

          <span className="px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold uppercase tracking-wider self-start sm:self-auto font-mono">
            Safety Buffer
          </span>
        </div>

        {/* Main Bunk Display */}
        <div className="mt-8">
          {!isPassing ? (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-rose-950/30 to-amber-950/20 border border-rose-500/30">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-rose-500/20 text-rose-400 shrink-0 shadow-lg shadow-rose-500/20">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-rose-400 block mb-1">
                      Zero Safe Bunks Available
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-slate-900">
                      0 Missable Classes
                    </h3>
                    <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1 max-w-xl leading-relaxed">
                      Your current attendance (<strong className="text-rose-400">{currentPct.toFixed(1)}%</strong>) is below the required <strong className="text-slate-100 dark:text-slate-100 light:text-slate-800">{r}%</strong>. Missing any more classes will push you further into the danger zone. Please refer to the <a href="#recovery" className="text-indigo-400 underline font-semibold hover:text-indigo-300">Recovery Planner</a> above.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-center shrink-0">
                  <span className="text-xs font-semibold text-rose-400 uppercase block">Buffer Deficit</span>
                  <span className="font-mono font-extrabold text-3xl text-rose-400">
                    -{(r - currentPct).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          ) : bunks.allowed === 0 ? (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-amber-950/30 to-slate-900/40 border border-amber-500/30">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-amber-500/20 text-amber-400 shrink-0 shadow-lg shadow-amber-500/20">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 block mb-1">
                      Razor-Thin Margin
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-slate-900">
                      0 Safe Bunks (Borderline)
                    </h3>
                    <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1 max-w-xl leading-relaxed">
                      You are right at the boundary line (<strong className="text-amber-400">{currentPct.toFixed(1)}%</strong> vs required <strong className="text-slate-100 dark:text-slate-100 light:text-slate-800">{r}%</strong>). Missing even 1 upcoming class will immediately drop your attendance below {r}%.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center shrink-0">
                  <span className="text-xs font-semibold text-amber-400 uppercase block">Remaining Bunks</span>
                  <span className="font-mono font-extrabold text-3xl text-amber-400">0</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-teal-950/30 via-slate-900/40 to-indigo-950/20 border border-teal-500/30 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-teal-500/20 text-teal-400 shrink-0 shadow-lg shadow-teal-500/20">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-400 block mb-1">
                      Safe Bunk Cushion
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-slate-900">
                      You Can Afford to Miss <span className="text-teal-400 font-mono underline decoration-teal-500/40">{bunks.allowed}</span> {bunks.allowed === 1 ? 'Class' : 'Classes'}
                    </h3>
                    <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1.5 max-w-xl leading-relaxed">
                      You can afford to miss <strong className="text-white dark:text-white light:text-slate-900">{bunks.allowed} upcoming {bunks.allowed === 1 ? 'class' : 'classes'}</strong> and still remain at or above <strong className="text-teal-400">{r}%</strong>.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/30 text-center shrink-0">
                  <span className="text-xs font-semibold text-teal-300 uppercase block">Safe Bunk Allowance</span>
                  <span className="font-mono font-extrabold text-3xl text-teal-400">
                    {bunks.allowed}
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Classes Allowed</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Detailed Bunk Safety Projection Breakdown */}
        {isPassing && bunks.allowed > 0 && (
          <div className="mt-6 p-4 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-3">
              <span className="text-xs text-slate-400 font-semibold uppercase block">Current Attendance</span>
              <span className="font-mono font-bold text-xl text-white dark:text-white light:text-slate-900">{currentPct.toFixed(1)}%</span>
              <span className="text-[11px] text-slate-500 block">({attended} / {total})</span>
            </div>

            <div className="p-3 border-y sm:border-y-0 sm:border-x border-slate-800 dark:border-slate-800 light:border-slate-200">
              <span className="text-xs text-amber-400 font-semibold uppercase block">If You Bunk All {bunks.allowed}</span>
              <span className="font-mono font-bold text-xl text-amber-400">{afterBunkPct}%</span>
              <span className="text-[11px] text-slate-500 block">({attended} / {afterBunkTotal})</span>
            </div>

            <div className="p-3">
              <span className="text-xs text-emerald-400 font-semibold uppercase block">Target Floor</span>
              <span className="font-mono font-bold text-xl text-emerald-400">{r}%</span>
              <span className="text-[11px] text-slate-500 block">Minimum criteria</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
