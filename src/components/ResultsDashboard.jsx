import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  AlertOctagon, 
  TrendingUp, 
  TrendingDown, 
  CheckCircle2, 
  XCircle, 
  Calendar, 
  Target, 
  Award,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import CircularGauge from './CircularGauge';

export default function ResultsDashboard({ result }) {
  if (!result) return null;

  const {
    percentage,
    total,
    attended,
    missed,
    required,
    isPassing,
    difference,
    status,
    statusLabel,
    statusDescription,
    classesNeeded,
    classesCanMiss,
  } = result;

  // Status visual configurations
  const statusStyles = {
    safe: {
      cardBg: 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400',
      badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      icon: ShieldCheck,
      iconColor: 'text-emerald-400',
      title: '🟢 Safe & Secure',
    },
    warning: {
      cardBg: 'bg-amber-950/20 border-amber-500/30 text-amber-400',
      badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      icon: AlertTriangle,
      iconColor: 'text-amber-400',
      title: '🟡 Warning: Borderline Attendance',
    },
    critical: {
      cardBg: 'bg-rose-950/20 border-rose-500/30 text-rose-400',
      badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
      icon: AlertOctagon,
      iconColor: 'text-rose-400',
      title: '🔴 Critical: Below Requirement',
    },
    neutral: {
      cardBg: 'bg-indigo-950/20 border-indigo-500/30 text-indigo-400',
      badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
      icon: Sparkles,
      iconColor: 'text-indigo-400',
      title: 'Ready for calculation',
    }
  }[status];

  const StatusIcon = statusStyles.icon;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Top Main Status Banner */}
      <div className={`p-5 sm:p-6 rounded-3xl border backdrop-blur-xl ${statusStyles.cardBg} transition-all`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className={`p-3 rounded-2xl ${statusStyles.badge} border shrink-0`}>
              <StatusIcon className={`w-6 h-6 ${statusStyles.iconColor}`} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-white dark:text-white light:text-slate-900">
                  {statusStyles.title}
                </h3>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${statusStyles.badge}`}>
                  {statusLabel}
                </span>
              </div>
              <p className="text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 mt-1 max-w-2xl leading-relaxed">
                {statusDescription}
              </p>
            </div>
          </div>

          {/* Quick Action Pill on Banner */}
          <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
            {isPassing ? (
              <div className="text-right">
                <span className="text-xs uppercase font-semibold text-emerald-400 block">Bunk Buffer</span>
                <span className="font-mono font-bold text-lg sm:text-xl text-white dark:text-white light:text-slate-900">
                  {classesCanMiss} {classesCanMiss === 1 ? 'Class' : 'Classes'}
                </span>
              </div>
            ) : (
              <div className="text-right">
                <span className="text-xs uppercase font-semibold text-rose-400 block">Classes Needed</span>
                <span className="font-mono font-bold text-lg sm:text-xl text-white dark:text-white light:text-slate-900">
                  {classesNeeded} {classesNeeded === 1 ? 'Class' : 'Classes'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Results Grid: Gauge on Left + 4 Metric Cards on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Interactive Circular Attendance Gauge Card */}
        <div className="lg:col-span-5 glass-panel p-6 sm:p-8 rounded-3xl flex flex-col items-center justify-between border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90 shadow-xl">
          <div className="w-full flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            <span>Visual Attendance Gauge</span>
            <span>Target: {required}%</span>
          </div>

          <div className="my-auto py-4">
            <CircularGauge
              percentage={percentage}
              required={required}
              status={status}
              size={230}
              strokeWidth={16}
            />
          </div>

          {/* Gauge Bottom Summary */}
          <div className="w-full pt-4 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center justify-between text-xs font-medium">
            <span className="text-slate-400">Target Gap:</span>
            <span className={`font-mono font-bold ${difference >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {difference >= 0 ? `+${difference}% Surplus` : `${difference}% Deficit`}
            </span>
          </div>
        </div>

        {/* Right: 4 Detailed Metric Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Card 1: Total Classes Conducted */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90 glass-card-hover flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Total Conducted</span>
              <div className="p-2 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 text-indigo-400">
                <Calendar className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-display font-extrabold text-3xl text-white dark:text-white light:text-slate-900 font-mono">
                {total}
              </span>
              <span className="text-xs text-slate-400 ml-1.5 font-medium">Total Sessions</span>
            </div>
            <p className="text-xs text-slate-400 mt-2 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 pt-2">
              Official classes scheduled & taken so far
            </p>
          </div>

          {/* Card 2: Classes Attended */}
          <div className="glass-panel p-5 rounded-2xl border border-emerald-500/20 glass-card-hover flex flex-col justify-between bg-emerald-950/10">
            <div className="flex items-center justify-between text-emerald-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Classes Attended</span>
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-display font-extrabold text-3xl text-emerald-400 font-mono">
                {attended}
              </span>
              <span className="text-xs text-emerald-500/80 ml-1.5 font-medium">Present</span>
            </div>
            <p className="text-xs text-slate-400 mt-2 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 pt-2">
              {total > 0 ? `${((attended / total) * 100).toFixed(1)}% of total classes attended` : 'No classes'}
            </p>
          </div>

          {/* Card 3: Classes Missed */}
          <div className="glass-panel p-5 rounded-2xl border border-rose-500/20 glass-card-hover flex flex-col justify-between bg-rose-950/10">
            <div className="flex items-center justify-between text-rose-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Classes Missed</span>
              <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <XCircle className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-display font-extrabold text-3xl text-rose-400 font-mono">
                {missed}
              </span>
              <span className="text-xs text-rose-500/80 ml-1.5 font-medium">Absent / Bunked</span>
            </div>
            <p className="text-xs text-slate-400 mt-2 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 pt-2">
              {total > 0 ? `${((missed / total) * 100).toFixed(1)}% attendance loss` : '0 missed'}
            </p>
          </div>

          {/* Card 4: Required Criteria */}
          <div className="glass-panel p-5 rounded-2xl border border-indigo-500/20 glass-card-hover flex flex-col justify-between bg-indigo-950/10">
            <div className="flex items-center justify-between text-indigo-400">
              <span className="text-xs font-semibold uppercase tracking-wider">Required Criteria</span>
              <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Target className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3">
              <span className="font-display font-extrabold text-3xl text-indigo-400 font-mono">
                {required}%
              </span>
              <span className="text-xs text-indigo-300 ml-1.5 font-medium">Target</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mt-2 border-t border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 pt-2">
              {isPassing ? (
                <span className="text-emerald-400 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> Met with +{difference}% margin
                </span>
              ) : (
                <span className="text-rose-400 flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5" /> Below by {Math.abs(difference)}%
                </span>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
