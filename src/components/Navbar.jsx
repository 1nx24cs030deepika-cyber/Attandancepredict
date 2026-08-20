import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Sun, 
  Moon, 
  Volume2, 
  VolumeX, 
  Menu, 
  X, 
  Calculator, 
  Calendar, 
  BookOpen, 
  Sparkles, 
  HelpCircle,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { soundManager } from '../utils/audio';

export default function Navbar({ 
  theme, 
  setTheme, 
  soundEnabled, 
  setSoundEnabled,
  overallStats 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleTheme = () => {
    soundManager.playClick();
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('attendiq_theme', newTheme);
  };

  const toggleSound = () => {
    const nextVal = !soundEnabled;
    setSoundEnabled(nextVal);
    soundManager.setEnabled(nextVal);
    if (nextVal) soundManager.playClick();
    localStorage.setItem('attendiq_sound', nextVal ? 'true' : 'false');
  };

  const navLinks = [
    { name: 'Calculator', href: '#calculator', icon: Calculator },
    { name: 'Recovery', href: '#recovery', icon: ShieldCheck },
    { name: 'Bunk Margin', href: '#bunks', icon: Zap },
    { name: 'Simulator', href: '#simulator', icon: Calendar },
    { name: 'Subjects', href: '#subjects', icon: BookOpen },
    { name: 'Formulas', href: '#formulas', icon: HelpCircle },
  ];

  const handleNavClick = () => {
    soundManager.playClick();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 dark:bg-slate-950/80 light:bg-white/80 border-b border-slate-800/60 dark:border-slate-800/60 light:border-slate-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <a 
            href="#" 
            onClick={() => soundManager.playClick()}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  AttendIQ
                </span>
                <span className="text-[10px] uppercase font-mono font-semibold tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  PRO
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">Smart Attendance & Predictor</p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={handleNavClick}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-slate-300 dark:text-slate-300 light:text-slate-600 hover:text-white dark:hover:text-white light:hover:text-slate-900 rounded-lg hover:bg-slate-800/60 dark:hover:bg-slate-800/60 light:hover:bg-slate-100 transition-all"
                >
                  <Icon className="w-4 h-4 text-indigo-400" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Icons & Toggles */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Status Pill (Desktop) */}
            {overallStats && (
              <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 dark:bg-slate-900/90 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 text-xs font-medium">
                <span className={`w-2 h-2 rounded-full ${overallStats.percentage >= overallStats.required ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400 animate-ping'}`} />
                <span className="text-slate-400">Current:</span>
                <span className={`font-bold font-mono ${overallStats.percentage >= overallStats.required ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {overallStats.percentage}%
                </span>
              </div>
            )}

            {/* Sound FX Toggle */}
            <button
              onClick={toggleSound}
              title={soundEnabled ? "Mute audio effects" : "Enable sound effects"}
              aria-label="Toggle sound effects"
              className="p-2 rounded-xl text-slate-400 hover:text-indigo-400 hover:bg-slate-800/60 dark:hover:bg-slate-800/60 light:hover:bg-slate-100 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 transition-all focus:outline-none"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-indigo-400" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              aria-label="Toggle theme"
              className="p-2 rounded-xl text-slate-400 hover:text-amber-400 hover:bg-slate-800/60 dark:hover:bg-slate-800/60 light:hover:bg-slate-100 border border-slate-800/60 dark:border-slate-800/60 light:border-slate-200 transition-all focus:outline-none"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => {
                soundManager.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="md:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 border border-slate-800 transition-all focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden px-4 pt-2 pb-4 space-y-1 bg-slate-950/95 dark:bg-slate-950/95 light:bg-white/95 border-b border-slate-800 dark:border-slate-800 light:border-slate-200 backdrop-blur-2xl animate-in slide-in-from-top-4 duration-200">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={handleNavClick}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium text-slate-200 dark:text-slate-200 light:text-slate-700 hover:bg-indigo-600/10 hover:text-indigo-400 transition-all"
              >
                <Icon className="w-5 h-5 text-indigo-400" />
                <span>{link.name}</span>
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
