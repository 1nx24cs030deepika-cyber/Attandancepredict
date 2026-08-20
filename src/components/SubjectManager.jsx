import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  ShieldCheck, 
  AlertTriangle, 
  AlertOctagon, 
  Download, 
  Copy, 
  RotateCcw,
  Sparkles,
  Search,
  Filter,
  CheckCircle2,
  XCircle,
  PlusCircle,
  MinusCircle
} from 'lucide-react';
import { calculateAttendance, calculateClassesNeeded, calculateBunksAllowed } from '../utils/attendanceCalculations';
import { soundManager } from '../utils/audio';

export default function SubjectManager({ 
  subjects, 
  setSubjects,
  onOpenShare 
}) {
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form state for adding/editing a subject
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    total: 30,
    attended: 24,
    required: 75
  });

  // Open Add Modal/Form
  const handleOpenAdd = () => {
    soundManager.playClick();
    setFormData({
      name: '',
      code: '',
      total: 30,
      attended: 24,
      required: 75
    });
    setEditingId(null);
    setIsAdding(true);
  };

  // Open Edit Form
  const handleOpenEdit = (subject) => {
    soundManager.playClick();
    setFormData({
      name: subject.name,
      code: subject.code || '',
      total: subject.total,
      attended: subject.attended,
      required: subject.required || 75
    });
    setEditingId(subject.id);
    setIsAdding(true);
  };

  // Save Subject (Create or Update)
  const handleSaveSubject = (e) => {
    e.preventDefault();
    soundManager.playClick();
    if (!formData.name.trim()) return;

    const t = Math.max(0, parseInt(formData.total, 10) || 0);
    const a = Math.min(t, Math.max(0, parseInt(formData.attended, 10) || 0));
    const r = Math.min(100, Math.max(1, parseInt(formData.required, 10) || 75));

    if (editingId) {
      setSubjects(prev => prev.map(s => s.id === editingId ? {
        ...s,
        name: formData.name.trim(),
        code: formData.code.trim().toUpperCase(),
        total: t,
        attended: a,
        required: r
      } : s));
    } else {
      const newSubject = {
        id: 'subj_' + Date.now(),
        name: formData.name.trim(),
        code: formData.code.trim().toUpperCase(),
        total: t,
        attended: a,
        required: r
      };
      setSubjects(prev => [...prev, newSubject]);
    }

    setIsAdding(false);
    setEditingId(null);
  };

  // Delete Subject
  const handleDeleteSubject = (id) => {
    soundManager.playWarning();
    if (window.confirm("Are you sure you want to delete this subject?")) {
      setSubjects(prev => prev.filter(s => s.id !== id));
    }
  };

  // Quick Increment: +1 Present
  const handleIncrementPresent = (id) => {
    soundManager.playClick();
    setSubjects(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          total: s.total + 1,
          attended: s.attended + 1
        };
      }
      return s;
    }));
  };

  // Quick Increment: +1 Absent (Missed)
  const handleIncrementAbsent = (id) => {
    soundManager.playClick();
    setSubjects(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          total: s.total + 1
        };
      }
      return s;
    }));
  };

  // Reset to default sample subjects
  const handleResetDefaults = () => {
    soundManager.playClick();
    if (window.confirm("Reset all subjects back to standard semester default subjects?")) {
      const defaults = [
        { id: 'subj_1', name: 'Database Management Systems (DBMS)', code: 'CS301', total: 40, attended: 33, required: 75 },
        { id: 'subj_2', name: 'Data Structures & Algorithms (DSA)', code: 'CS302', total: 45, attended: 31, required: 75 },
        { id: 'subj_3', name: 'Computer Networks (CN)', code: 'CS303', total: 38, attended: 29, required: 75 },
        { id: 'subj_4', name: 'Operating Systems (OS)', code: 'CS304', total: 35, attended: 30, required: 75 },
        { id: 'subj_5', name: 'Linear Algebra & Statistics', code: 'MA301', total: 30, attended: 22, required: 75 },
      ];
      setSubjects(defaults);
      localStorage.setItem('attendiq_subjects', JSON.stringify(defaults));
    }
  };

  // Export to CSV
  const handleExportCSV = () => {
    soundManager.playClick();
    const headers = ['Subject Name', 'Course Code', 'Total Conducted', 'Attended', 'Missed', 'Percentage', 'Required', 'Status', 'Classes Needed / Can Miss'];
    const rows = subjects.map(s => {
      const res = calculateAttendance(s.total, s.attended, s.required);
      const actionText = res.isPassing 
        ? `Can miss ${res.classesCanMiss} classes` 
        : `Need to attend ${res.classesNeeded} classes`;
      return [
        `"${s.name}"`,
        `"${s.code || ''}"`,
        s.total,
        s.attended,
        s.total - s.attended,
        `${res.percentage}%`,
        `${s.required}%`,
        res.statusLabel,
        `"${actionText}"`
      ];
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `AttendIQ_Subjects_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Calculate Overall Aggregate Across All Subjects
  const totalConductedAll = subjects.reduce((acc, s) => acc + s.total, 0);
  const totalAttendedAll = subjects.reduce((acc, s) => acc + s.attended, 0);
  const overallPercentage = totalConductedAll > 0 
    ? Number(((totalAttendedAll / totalConductedAll) * 100).toFixed(1)) 
    : 0;
  
  // Count by status
  const evaluatedSubjects = subjects.map(s => ({
    ...s,
    calc: calculateAttendance(s.total, s.attended, s.required)
  }));

  const safeCount = evaluatedSubjects.filter(s => s.calc.status === 'safe').length;
  const warningCount = evaluatedSubjects.filter(s => s.calc.status === 'warning').length;
  const criticalCount = evaluatedSubjects.filter(s => s.calc.status === 'critical').length;

  // Filtered list
  const filteredSubjects = evaluatedSubjects.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (s.code && s.code.toLowerCase().includes(searchQuery.toLowerCase()));
    if (!matchesSearch) return false;
    if (filter === 'all') return true;
    return s.calc.status === filter;
  });

  return (
    <div id="subjects" className="scroll-mt-24">
      <div className="glass-panel p-6 sm:p-8 md:p-10 rounded-3xl relative overflow-hidden border border-slate-700/50 dark:border-slate-700/50 light:border-slate-200/90 shadow-xl">
        
        {/* Section Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80 dark:border-slate-800/80 light:border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <BookOpen className="w-5 h-5" />
              </div>
              <h2 className="font-display text-2xl font-bold text-white dark:text-white light:text-slate-900">
                Subject-Wise Attendance Manager
              </h2>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-400 light:text-slate-500 mt-1">
              Track individual course attendance, log daily classes with 1-click, and monitor overall semester health.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-indigo-600/30 hover:scale-105 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add Subject</span>
            </button>

            <button
              onClick={handleExportCSV}
              title="Download CSV Spreadsheet"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white text-slate-300 dark:text-slate-300 light:text-slate-700 text-xs font-semibold border border-slate-800 dark:border-slate-800 light:border-slate-200 hover:bg-slate-800 transition-all"
            >
              <Download className="w-4 h-4 text-slate-400" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>

            <button
              onClick={handleResetDefaults}
              title="Reset to default sample subjects"
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/60 dark:hover:bg-slate-800/60 light:hover:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-200 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Aggregate Semester Stats Banner */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-slate-900/90 via-indigo-950/20 to-slate-900/90 border border-slate-800 dark:border-slate-800 light:border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <span className="text-xs uppercase font-semibold text-slate-400 block">Overall Attendance</span>
            <span className={`font-mono font-extrabold text-2xl sm:text-3xl ${overallPercentage >= 75 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {overallPercentage}%
            </span>
            <span className="text-[11px] text-slate-500 block">Across {subjects.length} Subjects</span>
          </div>

          <div className="border-l border-slate-800 dark:border-slate-800 light:border-slate-200 pl-4">
            <span className="text-xs uppercase font-semibold text-slate-400 block">Total Classes</span>
            <span className="font-mono font-extrabold text-2xl sm:text-3xl text-white dark:text-white light:text-slate-900">
              {totalAttendedAll} <span className="text-sm font-normal text-slate-400">/ {totalConductedAll}</span>
            </span>
            <span className="text-[11px] text-slate-500 block">Total Attended</span>
          </div>

          <div className="border-l border-slate-800 dark:border-slate-800 light:border-slate-200 pl-4">
            <span className="text-xs uppercase font-semibold text-emerald-400 block">Safe Subjects</span>
            <span className="font-mono font-extrabold text-2xl sm:text-3xl text-emerald-400">
              {safeCount}
            </span>
            <span className="text-[11px] text-slate-500 block">Meeting criteria</span>
          </div>

          <div className="border-l border-slate-800 dark:border-slate-800 light:border-slate-200 pl-4">
            <span className="text-xs uppercase font-semibold text-rose-400 block">At Risk / Warning</span>
            <span className="font-mono font-extrabold text-2xl sm:text-3xl text-rose-400">
              {warningCount + criticalCount}
            </span>
            <span className="text-[11px] text-slate-500 block">Requires attention</span>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search subject or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900/80 dark:bg-slate-900/80 light:bg-white text-xs sm:text-sm text-white dark:text-white light:text-slate-900 border border-slate-800 dark:border-slate-800 light:border-slate-200 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <span className="text-xs text-slate-400 font-semibold uppercase mr-1 hidden lg:inline">Filter:</span>
            {[
              { key: 'all', label: `All (${subjects.length})` },
              { key: 'safe', label: `Safe (${safeCount})` },
              { key: 'warning', label: `Warning (${warningCount})` },
              { key: 'critical', label: `Critical (${criticalCount})` },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => {
                  soundManager.playClick();
                  setFilter(f.key);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  filter === f.key
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-900/80 dark:bg-slate-900/80 light:bg-slate-100 text-slate-400 hover:text-white border border-slate-800 dark:border-slate-800 light:border-slate-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

        </div>

        {/* Add/Edit Modal/Drawer */}
        {isAdding && (
          <div className="mt-6 p-6 rounded-2xl bg-slate-900/95 dark:bg-slate-900/95 light:bg-white border border-indigo-500/30 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="font-bold text-base text-white dark:text-white light:text-slate-900">
                {editingId ? 'Edit Subject' : 'Add New Subject'}
              </h3>
              <button
                onClick={() => setIsAdding(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSubject} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-300 block mb-1">Subject Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Distributed Systems"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 dark:bg-slate-950 light:bg-slate-50 text-white dark:text-white light:text-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Code (Optional)</label>
                <input
                  type="text"
                  placeholder="CS402"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 dark:bg-slate-950 light:bg-slate-50 text-white dark:text-white light:text-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Total Classes</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={formData.total}
                  onChange={(e) => setFormData({ ...formData, total: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 dark:bg-slate-950 light:bg-slate-50 text-white dark:text-white light:text-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Attended</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={formData.attended}
                  onChange={(e) => setFormData({ ...formData, attended: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 dark:bg-slate-950 light:bg-slate-50 text-white dark:text-white light:text-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-indigo-500 font-mono"
                />
              </div>

              <div className="sm:col-span-2 md:col-span-5 flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/30 transition-all"
                >
                  {editingId ? 'Update Subject' : 'Save Subject'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Subjects Card Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSubjects.length === 0 ? (
            <div className="col-span-full p-8 text-center rounded-2xl bg-slate-900/40 border border-slate-800 text-slate-400">
              <p className="text-sm">No subjects found matching your query or filter.</p>
            </div>
          ) : (
            filteredSubjects.map((s) => {
              const res = s.calc;
              const statusConfig = {
                safe: {
                  border: 'border-emerald-500/20 hover:border-emerald-500/40',
                  badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                  text: 'text-emerald-400',
                  icon: ShieldCheck
                },
                warning: {
                  border: 'border-amber-500/20 hover:border-amber-500/40',
                  badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                  text: 'text-amber-400',
                  icon: AlertTriangle
                },
                critical: {
                  border: 'border-rose-500/20 hover:border-rose-500/40',
                  badge: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
                  text: 'text-rose-400',
                  icon: AlertOctagon
                },
                neutral: {
                  border: 'border-slate-800',
                  badge: 'bg-slate-800 text-slate-400',
                  text: 'text-slate-400',
                  icon: Sparkles
                }
              }[res.status];

              const StatusIcon = statusConfig.icon;

              return (
                <div 
                  key={s.id}
                  className={`p-5 rounded-2xl glass-panel border ${statusConfig.border} glass-card-hover flex flex-col justify-between`}
                >
                  {/* Subject Header */}
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-base text-white dark:text-white light:text-slate-900">
                            {s.name}
                          </h3>
                          {s.code && (
                            <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                              {s.code}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400 mt-0.5 block">
                          Required: {s.required}% criteria
                        </span>
                      </div>

                      {/* Status Pill */}
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusConfig.badge}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        <span>{res.statusLabel}</span>
                      </span>
                    </div>

                    {/* Numbers & Progress Bar */}
                    <div className="mt-4 flex items-baseline justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className={`font-display font-extrabold text-3xl font-mono ${statusConfig.text}`}>
                          {res.percentage}%
                        </span>
                        <span className="text-xs text-slate-400 font-mono font-medium">
                          ({s.attended} / {s.total})
                        </span>
                      </div>

                      {/* Classes Missed count */}
                      <span className="text-xs text-slate-400">
                        Missed: <strong className="text-rose-400 font-mono">{s.total - s.attended}</strong>
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-slate-900 dark:bg-slate-900 light:bg-slate-200 rounded-full overflow-hidden mt-2">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          res.status === 'safe' ? 'bg-emerald-500' : res.status === 'warning' ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${Math.min(100, res.percentage)}%` }}
                      />
                    </div>

                    {/* Bottom Intelligence Diagnosis */}
                    <div className="mt-3.5 p-2.5 rounded-xl bg-slate-950/60 dark:bg-slate-950/60 light:bg-slate-50 border border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 text-xs font-medium text-slate-300 dark:text-slate-300 light:text-slate-700">
                      {res.isPassing ? (
                        <div className="flex items-center justify-between">
                          <span className="text-emerald-400">✅ Bunk Cushion:</span>
                          <span className="font-mono font-bold text-white dark:text-white light:text-slate-900">
                            {res.classesCanMiss} {res.classesCanMiss === 1 ? 'class' : 'classes'} can be missed
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between">
                          <span className="text-rose-400">⚠️ Recovery Needed:</span>
                          <span className="font-mono font-bold text-white dark:text-white light:text-slate-900">
                            Attend next {res.classesNeeded} {res.classesNeeded === 1 ? 'class' : 'classes'} in a row
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Bottom Quick Actions */}
                  <div className="mt-4 pt-3 border-t border-slate-800/80 dark:border-slate-800/80 light:border-slate-200 flex items-center justify-between">
                    
                    {/* Quick +1 Attendance Buttons */}
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleIncrementPresent(s.id)}
                        title="Mark Present (+1 Attended, +1 Total)"
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-400 text-xs font-semibold border border-emerald-500/30 transition-all active:scale-95"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>Present</span>
                      </button>

                      <button
                        onClick={() => handleIncrementAbsent(s.id)}
                        title="Mark Absent (+1 Total, +0 Attended)"
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 text-xs font-semibold border border-rose-500/30 transition-all active:scale-95"
                      >
                        <MinusCircle className="w-3.5 h-3.5" />
                        <span>Absent</span>
                      </button>
                    </div>

                    {/* Edit / Delete Buttons */}
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(s)}
                        title="Edit Subject"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteSubject(s.id)}
                        title="Delete Subject"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                  </div>

                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
