import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Calculator from './components/Calculator';
import ResultsDashboard from './components/ResultsDashboard';
import RecoveryPlanner from './components/RecoveryPlanner';
import BunkPlanner from './components/BunkPlanner';
import ScenarioSimulator from './components/ScenarioSimulator';
import SubjectManager from './components/SubjectManager';
import SmartInsights from './components/SmartInsights';
import FormulaGuide from './components/FormulaGuide';
import ShareModal from './components/ShareModal';
import Footer from './components/Footer';
import { calculateAttendance } from './utils/attendanceCalculations';
import { soundManager } from './utils/audio';

// Default initial subjects
const DEFAULT_SUBJECTS = [
  { id: 'subj_1', name: 'Database Management Systems (DBMS)', code: 'CS301', total: 40, attended: 33, required: 75 },
  { id: 'subj_2', name: 'Data Structures & Algorithms (DSA)', code: 'CS302', total: 45, attended: 31, required: 75 },
  { id: 'subj_3', name: 'Computer Networks (CN)', code: 'CS303', total: 38, attended: 29, required: 75 },
  { id: 'subj_4', name: 'Operating Systems (OS)', code: 'CS304', total: 35, attended: 30, required: 75 },
  { id: 'subj_5', name: 'Linear Algebra & Statistics', code: 'MA301', total: 30, attended: 22, required: 75 },
];

export default function App() {
  // Theme state
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('attendiq_theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  // Sound preference state
  const [soundEnabled, setSoundEnabled] = useState(() => {
    return localStorage.getItem('attendiq_sound') === 'true';
  });

  // Calculator inputs state
  const [inputs, setInputs] = useState({
    total: 40,
    attended: 30,
    missed: 10,
    required: 75,
  });

  // Live calculation mode (instant reactivity as you type)
  const [liveMode, setLiveMode] = useState(true);

  // Active calculation result
  const [result, setResult] = useState(() => {
    return calculateAttendance(40, 30, 75);
  });

  // Subjects state with LocalStorage persistence
  const [subjects, setSubjects] = useState(() => {
    try {
      const saved = localStorage.getItem('attendiq_subjects');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore parse error
    }
    return DEFAULT_SUBJECTS;
  });

  // Share modal state
  const [shareModalOpen, setShareModalOpen] = useState(false);

  // Sync theme class to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Sync sound setting
  useEffect(() => {
    soundManager.setEnabled(soundEnabled);
  }, [soundEnabled]);

  // Save subjects to localStorage whenever changed
  useEffect(() => {
    try {
      localStorage.setItem('attendiq_subjects', JSON.stringify(subjects));
    } catch {
      // Storage error ignored
    }
  }, [subjects]);

  // Perform Calculation
  const handleCalculate = () => {
    const res = calculateAttendance(inputs.total, inputs.attended, inputs.required);
    setResult(res);
    if (res.isPassing) {
      soundManager.playSuccess();
    } else {
      soundManager.playWarning();
    }
  };

  // Reset inputs
  const handleReset = () => {
    setInputs({
      total: 40,
      attended: 30,
      missed: 10,
      required: 75,
    });
    setResult(calculateAttendance(40, 30, 75));
  };

  // Preset selector from Hero
  const handleSelectPreset = (preset) => {
    setInputs({
      total: preset.total,
      attended: preset.attended,
      missed: preset.missed,
      required: preset.required,
    });
    setResult(calculateAttendance(preset.total, preset.attended, preset.required));
  };

  // Overall aggregate stats for header pill
  const overallStats = useMemo(() => {
    const tot = subjects.reduce((a, b) => a + b.total, 0);
    const att = subjects.reduce((a, b) => a + b.attended, 0);
    const pct = tot > 0 ? Number(((att / tot) * 100).toFixed(1)) : 0;
    return {
      total: tot,
      attended: att,
      percentage: pct,
      required: 75
    };
  }, [subjects]);

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-slate-950 light:bg-slate-50 text-slate-100 dark:text-slate-100 light:text-slate-900 transition-colors duration-300">
      
      {/* Top Glassmorphic Navigation Bar */}
      <Navbar
        theme={theme}
        setTheme={setTheme}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        overallStats={overallStats}
      />

      {/* Hero Section */}
      <Hero onSelectPreset={handleSelectPreset} />

      {/* Main App Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20 pb-16">
        
        {/* Core Calculator & Instant Results Dashboard */}
        <section className="space-y-8">
          <Calculator
            inputs={inputs}
            setInputs={setInputs}
            onCalculate={handleCalculate}
            onReset={handleReset}
            onOpenShare={() => setShareModalOpen(true)}
            liveMode={liveMode}
            setLiveMode={setLiveMode}
          />

          {result && (
            <>
              <ResultsDashboard result={result} />
              <SmartInsights
                total={inputs.total}
                attended={inputs.attended}
                required={inputs.required}
              />
            </>
          )}
        </section>

        {/* Section: "How Many Classes Do I Need?" (Bunk Recovery Engine) */}
        <section>
          <RecoveryPlanner
            total={inputs.total}
            attended={inputs.attended}
            required={inputs.required}
          />
        </section>

        {/* Section: "How Many Classes Can I Safely Miss?" (Safe Bunk Planner) */}
        <section>
          <BunkPlanner
            total={inputs.total}
            attended={inputs.attended}
            required={inputs.required}
          />
        </section>

        {/* Section: Attendance Scenario Simulator ("Plan Your Attendance") */}
        <section>
          <ScenarioSimulator
            total={inputs.total}
            attended={inputs.attended}
            required={inputs.required}
          />
        </section>

        {/* Section: Subject-Wise Attendance Manager */}
        <section>
          <SubjectManager
            subjects={subjects}
            setSubjects={setSubjects}
            onOpenShare={() => setShareModalOpen(true)}
          />
        </section>

        {/* Section: Formula Guide */}
        <section>
          <FormulaGuide />
        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* Share / Export Modal */}
      <ShareModal
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
        result={result}
        subjects={subjects}
      />

    </div>
  );
}
