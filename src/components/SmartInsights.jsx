import React from 'react';
import { 
  Sparkles, 
  Lightbulb, 
  TrendingUp, 
  ShieldCheck, 
  AlertTriangle, 
  Target, 
  Compass
} from 'lucide-react';
import { generateSmartInsights } from '../utils/attendanceCalculations';

export default function SmartInsights({ total, attended, required }) {
  const insights = generateSmartInsights(total, attended, required);

  const iconMap = {
    success: ShieldCheck,
    critical: AlertTriangle,
    warning: AlertTriangle,
    info: Target,
    accent: TrendingUp,
  };

  const styleMap = {
    success: 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300',
    critical: 'bg-rose-950/20 border-rose-500/30 text-rose-300',
    warning: 'bg-amber-950/20 border-amber-500/30 text-amber-300',
    info: 'bg-indigo-950/20 border-indigo-500/30 text-indigo-300',
    accent: 'bg-cyan-950/20 border-cyan-500/30 text-cyan-300',
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-indigo-400" />
        <h3 className="font-display text-xl font-bold text-white dark:text-white light:text-slate-900">
          Smart Attendance Insights
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {insights.map((insight) => {
          const Icon = iconMap[insight.type] || Lightbulb;
          const style = styleMap[insight.type] || styleMap.info;

          return (
            <div
              key={insight.id}
              className={`p-4 rounded-2xl border ${style} backdrop-blur-md glass-card-hover flex items-start gap-3.5`}
            >
              <div className="p-2 rounded-xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-white shrink-0 mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 dark:text-slate-200 light:text-slate-900">
                  {insight.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 dark:text-slate-300 light:text-slate-600 leading-relaxed font-normal">
                  {insight.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
