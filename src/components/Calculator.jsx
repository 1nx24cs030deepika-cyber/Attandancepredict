import React, { useState, useEffect } from 'react';
import { 
  Calculator as CalcIcon, 
  RotateCcw, 
  Share2, 
  Sparkles, 
  Check, 
  AlertCircle, 
  Info, 
  Sliders,
  CheckCircle2,
  TrendingUp,
  Layers
} from 'lucide-react';
import { validateInputs } from '../utils/attendanceCalculations';
import { soundManager } from '../utils/audio';

export default function Calculator({
  inputs,
  setInputs,
  onCalculate,
  onReset,
  onOpenShare,
  liveMode,
  setLiveMode
}) {
  const [validationErrors, setValidationErrors] = useState({});
  const [autoSyncMissed, setAutoSyncMissed] = useState(true);
  const [showCustomTarget, setShowCustomTarget] = useState(false);

  // Preset percentage options
  const targetPresets = [75, 80, 85, 90];

  // Auto-validate whenever inputs change
  useEffect(() => {
    const val = validateInputs(inputs.total, inputs.attended, inputs.missed, inputs.required);
    setValidationErrors(val.errors);

    if (liveMode && val.isValid) {
      onCalculate();
    }
  }, [inputs, liveMode]);

  // Handle Total classes change
  const handleTotalChange = (e) => {
    const rawVal = e.target.value;
    const t = rawVal === '' ? '' : Math.max(0, parseInt(rawVal, 10) || 0);
    
    setInputs(prev => {
      const a = prev.attended === '' ? 0 : Number(prev.attended);
      let newAttended = prev.attended;
      let newMissed = prev.missed;

      if (autoSyncMissed && t !== '') {
        const safeAttended = Math.min(t, a);
        newAttended = safeAttended;
        newMissed = Math.max(0, t - safeAttended);
      }

      return {
        ...prev,
        total: t,
        attended: newAttended,
        missed: newMissed
      };
    });
  };

  // Handle Attended classes change
  const handleAttendedChange = (e) => {
    const rawVal = e.target.value;
    const a = rawVal === '' ? '' : Math.max(0, parseInt(rawVal, 10) || 0);

    setInputs(prev => {
      const t = prev.total === '' ? 0 : Number(prev.total);
      let newMissed = prev.missed;

      if (autoSyncMissed && t !== '' && a !== '') {
        newMissed = Math.max(0, t - Number(a));
      }

      return {
        ...prev,
        attended: a,
        missed: newMissed
      };
    });
  };

  // Handle Missed classes change
  const handleMissedChange = (e) => {
    const rawVal = e.target.value;
    const m = rawVal === '' ? '' : Math.max(0, parseInt(rawVal, 10) || 0);

    setInputs(prev => {
      const t = prev.total === '' ? 0 : Number(prev.total);
      let newAttended = prev.attended;

      if (autoSyncMissed && t !== '' && m !== '') {
        newAttended = Math.max(0, t - Number(m));
      }

      return {
        ...prev,
        missed: m,
        attended: newAttended
      };
    });
  };

  // Handle Target Percentage Selection
  const handleTargetSelect = (pct) => {
    soundManager.playClick();
    setShowCustomTarget(false);
    setInputs(prev => ({ ...prev, required: pct }));
  };

  // Handle Custom Target input
  const handleCustomTargetChange = (e) => {
    const val = Math.min(100, Math.max(1, Number(e.target.value) || 1));
    setInputs(prev => ({ ...prev, required: val }));
  };

  // Submit Calculate
  const handleSubmit = (e) => {
    e.preventDefault();
    soundManager.playClick();
    onCalculate();
  };

  return (
    <div id="calculator" className="scroll-mt-24">
      <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-3xl relative overflow-hidden shadow-xl border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90">
        
        {/* Card Top Title & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <CalcIcon className="w-5 h-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white dark:text-white light:text-slate-900">
                Interactive Attendance Calculator
              </h2>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500 mt-1">
              Enter your classes below for instant percentage, bunk limits, and recovery metrics.
            </p>
          </div>

          {/* Quick Toolbar */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            {/* Live mode toggle */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                setLiveMode(!liveMode);
              }}
              title="Calculate in real-time as you type"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                liveMode 
                  ? 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30' 
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Live Mode: {liveMode ? 'ON' : 'OFF'}</span>
            </button>

            {/* Reset Button */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onReset();
              }}
              title="Reset inputs to defaults"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 dark:hover:bg-slate-800/60 light:hover:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 transition-all focus:outline-none"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            {/* Share / Copy Button */}
            <button
              type="button"
              onClick={() => {
                soundManager.playClick();
                onOpenShare();
              }}
              title="Share or copy calculation summary"
              className="p-2 rounded-xl text-slate-400 hover:text-indigo-400 hover:bg-slate-800/60 dark:hover:bg-slate-800/60 light:hover:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 transition-all focus:outline-none"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Calculator Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-8">
          
          {/* Main 3 Input Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Input 1: Total Classes Conducted */}
            <div className="space-y-2">
              <label 
                htmlFor="totalClassesInput"
                className="block text-sm font-semibold text-slate-200 dark:text-slate-200 light:text-slate-700"
              >
                Total Classes Conducted <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <input
                  id="totalClassesInput"
                  type="number"
                  min="0"
                  max="10000"
                  step="1"
                  placeholder="e.g. 40"
                  value={inputs.total}
                  onChange={handleTotalChange}
                  className={`w-full px-4 py-3.5 rounded-2xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white text-white dark:text-white light:text-slate-900 border ${
                    validationErrors.total 
                      ? 'border-rose-500 focus:ring-rose-500' 
                      : 'border-slate-800 dark:border-slate-800 light:border-slate-300 focus:border-indigo-500 focus:ring-indigo-500'
                  } focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-slate-950 font-mono text-lg font-bold transition-all`}
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500 uppercase">
                  Classes
                </span>
              </div>
              {validationErrors.total && (
                <p className="text-xs text-rose-400 flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{validationErrors.total}</span>
                </p>
              )}
            </div>

            {/* Input 2: Classes Attended */}
            <div className="space-y-2">
              <label 
                htmlFor="attendedClassesInput"
                className="block text-sm font-semibold text-emerald-400 dark:text-emerald-400 light:text-emerald-600"
              >
                Classes Attended (Present) <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <input
                  id="attendedClassesInput"
                  type="number"
                  min="0"
                  max="10000"
                  step="1"
                  placeholder="e.g. 30"
                  value={inputs.attended}
                  onChange={handleAttendedChange}
                  className={`w-full px-4 py-3.5 rounded-2xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white text-emerald-400 dark:text-emerald-400 light:text-emerald-600 border ${
                    validationErrors.attended 
                      ? 'border-rose-500 focus:ring-rose-500' 
                      : 'border-slate-800 dark:border-slate-800 light:border-slate-300 focus:border-emerald-500 focus:ring-emerald-500'
                  } focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-slate-950 font-mono text-lg font-bold transition-all`}
                  required
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-emerald-500/70 uppercase">
                  Present
                </span>
              </div>
              {validationErrors.attended && (
                <p className="text-xs text-rose-400 flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{validationErrors.attended}</span>
                </p>
              )}
            </div>

            {/* Input 3: Classes Missed */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label 
                  htmlFor="missedClassesInput"
                  className="block text-sm font-semibold text-rose-400 dark:text-rose-400 light:text-rose-600"
                >
                  Classes Missed (Absent)
                </label>
                <button
                  type="button"
                  onClick={() => setAutoSyncMissed(!autoSyncMissed)}
                  className="text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  {autoSyncMissed ? '⚡ Auto-sync' : '✏️ Manual'}
                </button>
              </div>
              <div className="relative">
                <input
                  id="missedClassesInput"
                  type="number"
                  min="0"
                  max="10000"
                  step="1"
                  placeholder="e.g. 10"
                  value={inputs.missed}
                  onChange={handleMissedChange}
                  className={`w-full px-4 py-3.5 rounded-2xl bg-slate-900/90 dark:bg-slate-900/90 light:bg-white text-rose-400 dark:text-rose-400 light:text-rose-600 border ${
                    validationErrors.missed 
                      ? 'border-rose-500 focus:ring-rose-500' 
                      : 'border-slate-800 dark:border-slate-800 light:border-slate-300 focus:border-rose-500 focus:ring-rose-500'
                  } focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-offset-slate-950 font-mono text-lg font-bold transition-all`}
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-rose-500/70 uppercase">
                  Absent
                </span>
              </div>
              {validationErrors.missed && (
                <p className="text-xs text-rose-400 flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{validationErrors.missed}</span>
                </p>
              )}
            </div>

          </div>

          {/* Section: Required Attendance % Selector */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <span className="text-sm font-semibold text-white dark:text-white light:text-slate-900 block">
                  Required Attendance Criteria (%)
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-400 light:text-slate-500">
                  Minimum attendance criteria set by your college/university
                </span>
              </div>

              {/* Current Target Badge */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <span className="text-xs font-medium text-slate-400">Selected Target:</span>
                <span className="px-3 py-1 rounded-xl bg-indigo-600 text-white font-mono font-bold text-sm shadow-md shadow-indigo-600/30">
                  {inputs.required}%
                </span>
              </div>
            </div>

            {/* Target Preset Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {targetPresets.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => handleTargetSelect(pct)}
                  className={`py-2.5 px-3 rounded-xl text-sm font-bold font-mono transition-all flex items-center justify-center gap-1.5 ${
                    inputs.required === pct && !showCustomTarget
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105 border border-indigo-400'
                      : 'bg-slate-900 dark:bg-slate-900 light:bg-white text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-slate-800 border border-slate-800 dark:border-slate-800 light:border-slate-200'
                  }`}
                >
                  {inputs.required === pct && !showCustomTarget && (
                    <Check className="w-3.5 h-3.5" />
                  )}
                  <span>{pct}%</span>
                </button>
              ))}

              {/* Custom Target Toggle Button */}
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick();
                  setShowCustomTarget(true);
                }}
                className={`py-2.5 px-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-1.5 ${
                  showCustomTarget || !targetPresets.includes(Number(inputs.required))
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105 border border-indigo-400'
                    : 'bg-slate-900 dark:bg-slate-900 light:bg-white text-slate-300 dark:text-slate-300 light:text-slate-700 hover:bg-slate-800 border border-slate-800 dark:border-slate-800 light:border-slate-200'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Custom</span>
              </button>
            </div>

            {/* Custom Target Slider & Number Input */}
            {(showCustomTarget || !targetPresets.includes(Number(inputs.required))) && (
              <div className="mt-4 pt-4 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 animate-in fade-in duration-200 flex flex-col sm:flex-row sm:items-center gap-4">
                <input
                  type="range"
                  min="50"
                  max="100"
                  step="1"
                  value={inputs.required}
                  onChange={handleCustomTargetChange}
                  className="w-full h-2 bg-slate-800 rounded-lg cursor-pointer accent-indigo-500"
                />
                <div className="flex items-center gap-2 shrink-0">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={inputs.required}
                    onChange={handleCustomTargetChange}
                    className="w-20 px-3 py-1.5 rounded-xl bg-slate-950 dark:bg-slate-950 light:bg-white text-white dark:text-white light:text-slate-900 font-mono font-bold text-center border border-slate-700 focus:outline-none focus:border-indigo-500"
                  />
                  <span className="text-sm font-semibold text-slate-400">%</span>
                </div>
              </div>
            )}
          </div>

          {/* Calculate Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:from-indigo-500 hover:via-purple-500 hover:to-indigo-500 text-white font-bold text-base sm:text-lg shadow-xl shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 focus:outline-none"
            >
              <CalcIcon className="w-5 h-5" />
              <span>Calculate Attendance & Bunk Margin</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
