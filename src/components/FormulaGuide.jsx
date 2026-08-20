import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Code, 
  BookOpen, 
  Sparkles, 
  Calculator, 
  CheckCircle2 
} from 'lucide-react';
import { soundManager } from '../utils/audio';

export default function FormulaGuide() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    soundManager.playClick();
    setIsOpen(!isOpen);
  };

  return (
    <div id="formulas" className="scroll-mt-24">
      <div className="glass-panel rounded-3xl border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90 overflow-hidden shadow-xl">
        
        {/* Accordion Header */}
        <button
          onClick={toggleOpen}
          className="w-full p-6 sm:p-8 flex items-center justify-between text-left hover:bg-slate-900/40 dark:hover:bg-slate-900/40 light:hover:bg-slate-50 transition-all focus:outline-none"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white dark:text-white light:text-slate-900">
                How is Attendance Calculated?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-400 light:text-slate-500 mt-0.5">
                Understand the exact mathematical formulas for attendance, recovery streaks, and bunk limits.
              </p>
            </div>
          </div>

          <div className="p-2 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 text-slate-400">
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </button>

        {/* Expandable Body */}
        {isOpen && (
          <div className="px-6 pb-8 sm:px-8 space-y-6 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 pt-6 animate-in slide-in-from-top-4 duration-300">
            
            {/* Formula 1: Basic Attendance % */}
            <div className="p-5 rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-mono text-xs font-bold flex items-center justify-center">
                  1
                </span>
                <h4 className="font-bold text-sm text-white dark:text-white light:text-slate-900">
                  Current Attendance Percentage
                </h4>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 dark:bg-slate-950 light:bg-white border border-slate-800 font-mono text-xs sm:text-sm text-indigo-300 overflow-x-auto">
                Attendance % = (Classes Attended / Total Conducted Classes) × 100
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>Example:</strong> If you attended 30 classes out of 40 conducted: (30 / 40) × 100 = <strong>75.00%</strong>.
              </p>
            </div>

            {/* Formula 2: Consecutive Classes Needed (Recovery) */}
            <div className="p-5 rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-mono text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h4 className="font-bold text-sm text-white dark:text-white light:text-slate-900">
                  Classes Needed to Reach Target % (x)
                </h4>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 dark:bg-slate-950 light:bg-white border border-slate-800 font-mono text-xs sm:text-sm text-purple-300 space-y-1 overflow-x-auto">
                <div>(A + x) / (T + x) ≥ Required % / 100</div>
                <div className="text-slate-400 text-xs">Solving for x:</div>
                <div className="text-purple-400 font-bold">x = ⌈ (Required% × T - 100 × A) / (100 - Required%) ⌉</div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>Example:</strong> With 30 attended out of 40 and Target = 80%: <br />
                x = ⌈ (80 × 40 - 100 × 30) / (100 - 80) ⌉ = ⌈ (3200 - 3000) / 20 ⌉ = ⌈ 200 / 20 ⌉ = <strong>10 classes</strong>.
              </p>
            </div>

            {/* Formula 3: Classes Can Safely Miss (Bunks) */}
            <div className="p-5 rounded-2xl bg-slate-900/70 dark:bg-slate-900/70 light:bg-slate-50 border border-slate-800 dark:border-slate-800 light:border-slate-200 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-amber-600 text-white font-mono text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <h4 className="font-bold text-sm text-white dark:text-white light:text-slate-900">
                  Safe Bunk Margin (y)
                </h4>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 dark:bg-slate-950 light:bg-white border border-slate-800 font-mono text-xs sm:text-sm text-amber-300 space-y-1 overflow-x-auto">
                <div>A / (T + y) ≥ Required % / 100</div>
                <div className="text-slate-400 text-xs">Solving for y:</div>
                <div className="text-amber-400 font-bold">y = ⌊ (100 × A - Required% × T) / Required% ⌋</div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                <strong>Example:</strong> With 42 attended out of 50 and Required = 75%: <br />
                y = ⌊ (100 × 42 - 75 × 50) / 75 ⌋ = ⌊ (4200 - 3750) / 75 ⌋ = ⌊ 450 / 75 ⌋ = <strong>6 classes</strong>.
              </p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
