import React from 'react';
import { 
  ShieldAlert, 
  CheckCircle2, 
  Flame, 
  ArrowUpRight, 
  AlertOctagon, 
  Award,
  Zap,
  Clock,
  Sparkles
} from 'lucide-react';
import { calculateMilestones, calculateClassesNeeded } from '../utils/attendanceCalculations';

export default function RecoveryPlanner({ total, attended, required }) {
  const t = Number(total) || 0;
  const a = Number(attended) || 0;
  const r = Number(required) || 75;

  const recovery = calculateClassesNeeded(t, a, r);
  const milestones = calculateMilestones(t, a);
  const currentPct = t > 0 ? (a / t) * 100 : 0;

  return (
    <div id="recovery" className="scroll-mt-24">
      <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-3xl relative overflow-hidden border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90 shadow-xl">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
                <Flame className="w-5 h-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white dark:text-white light:text-slate-900">
                How Many Classes Do I Need?
              </h2>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500 mt-1">
              Minimum consecutive classes you must attend to achieve your target percentage.
            </p>
          </div>

          <span className="px-3.5 py-1.5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold uppercase tracking-wider self-start sm:self-auto font-mono">
            Target: {r}%
          </span>
        </div>

        {/* Highlight Banner */}
        <div className="mt-8">
          {recovery.isImpossible ? (
            <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-rose-500/20 text-rose-400 shrink-0">
                <AlertOctagon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-rose-400">Target Unattainable (100%)</h3>
                <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1">
                  {recovery.message}
                </p>
              </div>
            </div>
          ) : currentPct >= r ? (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-emerald-950/30 to-teal-950/20 border border-emerald-500/30">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-emerald-500/20 text-emerald-400 shrink-0 shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 block mb-1">
                      Criterion Met & Safe
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-slate-900">
                      0 Additional Classes Needed
                    </h3>
                    <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1 max-w-xl">
                      Your current attendance (<strong className="text-emerald-400">{currentPct.toFixed(1)}%</strong>) already exceeds the required <strong className="text-slate-100 dark:text-slate-100 light:text-slate-800">{r}%</strong> threshold. Keep up the great consistency!
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white text-center border border-slate-800 shrink-0">
                  <span className="text-xs font-semibold text-slate-400 uppercase block">Surplus Buffer</span>
                  <span className="font-mono font-extrabold text-2xl text-emerald-400">
                    +{(currentPct - r).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-purple-950/30 via-indigo-950/20 to-slate-900/40 border border-purple-500/30 shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-purple-500/20 text-purple-400 shrink-0 shadow-lg shadow-purple-500/20 animate-pulse">
                    <Flame className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400 block mb-1">
                      Recovery Requirement
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white dark:text-white light:text-slate-900">
                      Attend <span className="text-purple-400 font-mono underline decoration-purple-500/40">{recovery.needed}</span> Consecutive Classes
                    </h3>
                    <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1.5 max-w-xl">
                      You need to attend <strong className="text-white dark:text-white light:text-slate-900">{recovery.needed} more {recovery.needed === 1 ? 'class' : 'classes'}</strong> without missing any to lift your attendance from <strong className="text-rose-400">{currentPct.toFixed(1)}%</strong> up to <strong className="text-purple-400">{r}%</strong>.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-center shrink-0">
                  <span className="text-xs font-semibold text-purple-300 uppercase block">Consecutive Streak</span>
                  <span className="font-mono font-extrabold text-3xl text-purple-400">
                    {recovery.needed}
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Classes in a row</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Milestone Targets Matrix */}
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-4 h-4 text-indigo-400" />
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-300 dark:text-slate-300 light:text-slate-700">
              Consecutive Classes Needed for Other Common Targets
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestones.map((m) => (
              <div 
                key={m.target}
                className={`p-4 rounded-2xl border transition-all ${
                  m.isMet 
                    ? 'bg-emerald-950/15 border-emerald-500/30' 
                    : m.target === r
                    ? 'bg-purple-950/25 border-purple-500/50 shadow-md shadow-purple-500/10'
                    : 'bg-slate-900/60 dark:bg-slate-900/60 light:bg-white border-slate-800/80 dark:border-slate-800/80 light:border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono font-bold text-base text-white dark:text-white light:text-slate-900">
                    {m.target}% Target
                  </span>
                  {m.isMet ? (
                    <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <CheckCircle2 className="w-3 h-3" /> Met
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                      Goal
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  {m.isMet ? (
                    <div>
                      <span className="font-mono font-bold text-xl text-emerald-400">Achieved</span>
                      <p className="text-xs text-slate-400 mt-1">Can miss up to {m.classesCanMiss} classes</p>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-mono font-extrabold text-2xl text-white dark:text-white light:text-slate-900">
                          {m.classesNeeded}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">classes needed</span>
                      </div>
                      <p className="text-xs text-slate-400 mt-1">
                        Attend {m.classesNeeded} in a row without cuts
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
