import React from 'react';
import { ShieldCheck, AlertTriangle, AlertOctagon, TrendingUp, Sparkles } from 'lucide-react';

export default function CircularGauge({ 
  percentage = 0, 
  required = 75, 
  status = 'safe',
  size = 240,
  strokeWidth = 16,
  showThresholdMarker = true,
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  
  // Clamped percentage for SVG stroke fill
  const clampedPct = Math.min(100, Math.max(0, percentage));
  const strokeDashoffset = circumference - (clampedPct / 100) * circumference;

  // Calculate angle for the required target needle indicator
  const requiredAngle = (required / 100) * 360 - 90;
  const rad = (requiredAngle * Math.PI) / 180;
  const markerX = size / 2 + (radius) * Math.cos(rad);
  const markerY = size / 2 + (radius) * Math.sin(rad);

  // Status colors & gradients
  const config = {
    safe: {
      gradientId: 'gaugeSafeGrad',
      startColor: '#10b981',
      endColor: '#059669',
      glowColor: 'rgba(16, 185, 129, 0.35)',
      badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      badgeLabel: 'Safe Zone',
      icon: ShieldCheck
    },
    warning: {
      gradientId: 'gaugeWarningGrad',
      startColor: '#f59e0b',
      endColor: '#d97706',
      glowColor: 'rgba(245, 158, 11, 0.35)',
      badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      badgeLabel: 'Near Minimum',
      icon: AlertTriangle
    },
    critical: {
      gradientId: 'gaugeCriticalGrad',
      startColor: '#f43f5e',
      endColor: '#e11d48',
      glowColor: 'rgba(244, 63, 94, 0.35)',
      badgeBg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      badgeLabel: 'Action Required',
      icon: AlertOctagon
    },
    neutral: {
      gradientId: 'gaugeNeutralGrad',
      startColor: '#6366f1',
      endColor: '#4f46e5',
      glowColor: 'rgba(99, 102, 241, 0.25)',
      badgeBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
      badgeLabel: 'No Data',
      icon: Sparkles
    }
  }[status] || {
    gradientId: 'gaugeNeutralGrad',
    startColor: '#6366f1',
    endColor: '#4f46e5',
    glowColor: 'rgba(99, 102, 241, 0.25)',
    badgeBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
    badgeLabel: 'Ready',
    icon: Sparkles
  };

  const StatusIcon = config.icon;

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Glow behind ring */}
      <div 
        className="absolute rounded-full filter blur-2xl transition-all duration-700 pointer-events-none"
        style={{
          width: size * 0.75,
          height: size * 0.75,
          backgroundColor: config.glowColor,
        }}
      />

      <div className="relative" style={{ width: size, height: size }}>
        <svg 
          width={size} 
          height={size} 
          viewBox={`0 0 ${size} ${size}`}
          className="transform -rotate-90"
        >
          <defs>
            {/* Safe Gradient */}
            <linearGradient id="gaugeSafeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            {/* Warning Gradient */}
            <linearGradient id="gaugeWarningGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>

            {/* Critical Gradient */}
            <linearGradient id="gaugeCriticalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fb7185" />
              <stop offset="100%" stopColor="#e11d48" />
            </linearGradient>

            {/* Neutral Gradient */}
            <linearGradient id="gaugeNeutralGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#4f46e5" />
            </linearGradient>
          </defs>

          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke="currentColor"
            className="text-slate-800/80 dark:text-slate-800/80 light:text-slate-200"
            strokeWidth={strokeWidth}
          />

          {/* Animated Progress Stroke */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="transparent"
            stroke={`url(#${config.gradientId})`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 0.8s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.5s ease',
            }}
          />

          {/* Required Percentage Threshold Marker Tick */}
          {showThresholdMarker && required > 0 && required <= 100 && (
            <g className="transform rotate-90 origin-center">
              <circle
                cx={markerX}
                cy={markerY}
                r={strokeWidth / 3.2}
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="2"
                className="filter drop-shadow"
              />
            </g>
          )}
        </svg>

        {/* Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4 select-none">
          <div className="flex items-baseline justify-center">
            <span className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white dark:text-white light:text-slate-900 animate-number">
              {percentage.toFixed(1)}
            </span>
            <span className="font-display text-2xl sm:text-3xl font-bold text-slate-400 dark:text-slate-400 light:text-slate-500 ml-0.5">
              %
            </span>
          </div>

          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400 light:text-slate-500 mt-1">
            Current Attendance
          </p>

          {/* Status Badge */}
          <div className={`mt-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${config.badgeBg} transition-all`}>
            <StatusIcon className="w-3.5 h-3.5" />
            <span>{config.badgeLabel}</span>
          </div>
        </div>
      </div>

      {/* Target Marker Legend */}
      {showThresholdMarker && (
        <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-slate-400 light:text-slate-500">
          <span className="w-2 h-2 rounded-full bg-white shadow" />
          <span>Target Threshold: <strong className="text-slate-200 dark:text-slate-200 light:text-slate-700">{required}%</strong></span>
        </div>
      )}
    </div>
  );
}
