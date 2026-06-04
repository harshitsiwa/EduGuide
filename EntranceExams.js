import React, { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Clock, 
  Calendar, 
  Bookmark, 
  ChevronDown, 
  ChevronUp, 
  CheckSquare, 
  Square,
  Award,
  AlertCircle
} from 'lucide-react';
import { examsData } from '../data/examsData';

export const EntranceExams = () => {
  const { 
    savedExams, 
    toggleSaveExam, 
    examTracker, 
    toggleExamTrackerItem 
  } = useContext(AppContext);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [expandedExamId, setExpandedExamId] = useState(null);

  // Time States for dynamic live countdown clock ticks
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      const today = new Date("2026-05-23T17:30:00"); // Mock current local time matching metadata
      // Let's do a mock countdown adding time elapsed since load
      const elapsed = (Date.now() % 60000) / 1000;
      setTimeStr(new Date().toLocaleTimeString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const categories = ['All', 'Engineering', 'Medical', 'Law', 'Management'];
  const difficulties = ['All', 'Extreme', 'Hard', 'Moderate'];

  // Filter Logic
  const filteredExams = examsData.filter(exam => {
    const matchesSearch = exam.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          exam.prepStrategy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || exam.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'All' || exam.difficulty === selectedDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const getDaysLeft = (examDateStr) => {
    const today = new Date("2026-05-23");
    const examDate = new Date(examDateStr);
    const diffTime = examDate - today;
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const handleToggleSyllabus = (examId) => {
    setExpandedExamId(prev => prev === examId ? null : examId);
  };

  // Monthly mockup calendar helper variables
  const mockCalendarDays = [
    { day: 25, active: false, label: "" },
    { day: 26, active: false, label: "" },
    { day: 27, active: false, label: "" },
    { day: 28, active: false, label: "" },
    { day: 29, active: false, label: "" },
    { day: 30, active: false, label: "" },
    { day: 31, active: false, label: "" },
    { day: 1, active: false, label: "" },
    { day: 2, active: false, label: "" },
    { day: 3, active: false, label: "" },
    { day: 4, active: false, label: "" },
    { day: 5, active: false, label: "" },
    { day: 6, active: false, label: "" },
    { day: 7, active: false, label: "" },
    { day: 8, active: true, label: "JEE Advanced Exam" }, // June 8
    { day: 9, active: false, label: "" },
    { day: 10, active: false, label: "" },
    { day: 11, active: false, label: "" },
    { day: 12, active: false, label: "" },
    { day: 13, active: false, label: "" },
    { day: 14, active: false, label: "" },
    { day: 15, active: false, label: "" },
    { day: 16, active: false, label: "" },
    { day: 17, active: false, label: "" },
    { day: 18, active: false, label: "" },
    { day: 19, active: false, label: "" },
    { day: 20, active: false, label: "" },
    { day: 21, active: false, label: "" },
    { day: 22, active: false, label: "" },
    { day: 23, active: false, label: "" },
    { day: 24, active: false, label: "" },
    { day: 25, active: false, label: "" },
    { day: 26, active: false, label: "" },
    { day: 27, active: false, label: "" },
    { day: 28, active: true, label: "NEET UG Exam" } // June 28
  ];

  return (
    <div className="w-full flex flex-col gap-8 text-left p-6 lg:p-10 bg-slate-50 dark:bg-brand-dark/40 min-h-screen">
      
      {/* Header with Search Input */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            Entrance Exams Hub <BookOpen className="w-7 h-7 text-brand-purple text-glow animate-pulse" />
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Search major standardized assessments, study negative-marking strategies, and toggle persistent trackers.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-sm w-full">
          <input
            type="text"
            placeholder="Search exams, strategies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-brand-slateLight text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple dark:text-slate-200"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Sidebar Filters & Calendar (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Category/Difficulty filters */}
          <GlassCard className="p-5 flex flex-col gap-4 border border-slate-100 dark:border-white/5 text-left" hoverEffect={false}>
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white text-sm">
              <Filter className="w-4 h-4 text-brand-purple" /> Filter Settings
            </div>
            
            {/* Category selection */}
            <div className="flex flex-col gap-1.5 text-xs text-slate-600 dark:text-slate-400">
              <span className="font-bold">By Specialization</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {categories.map((cat, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                      selectedCategory === cat
                        ? 'bg-brand-purple text-white border-brand-purple'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-brand-slateLight/20 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty selection */}
            <div className="flex flex-col gap-1.5 text-xs text-slate-600 dark:text-slate-400 mt-2">
              <span className="font-bold">By Difficulty Level</span>
              <div className="flex flex-wrap gap-2 mt-1">
                {difficulties.map((diff, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`px-3 py-1.5 rounded-lg border font-semibold transition-all ${
                      selectedDifficulty === diff
                        ? 'bg-brand-cyan text-slate-900 border-brand-cyan font-bold'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-brand-slateLight/20 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Calendar Widget */}
          <GlassCard className="p-5 flex flex-col gap-3 border border-slate-100 dark:border-white/5 text-left" hoverEffect={false}>
            <div className="flex items-center gap-1.5 pb-3 border-b border-slate-100 dark:border-white/5">
              <Calendar className="w-5 h-5 text-brand-purple" />
              <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">Exam Date Tracker</h3>
            </div>
            
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">June 2026 (Highlights)</p>
            
            {/* Mock monthly calendar grids */}
            <div className="grid grid-cols-7 gap-1 mt-2 text-center text-[10px] font-bold text-slate-500">
              <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 mt-2">
              {mockCalendarDays.map((c, i) => (
                <div
                  key={i}
                  title={c.label}
                  className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-extrabold cursor-pointer border relative group ${
                    c.active 
                      ? 'bg-gradient-to-tr from-brand-indigo to-brand-cyan text-white border-brand-indigo shadow shadow-brand-glow animate-pulse'
                      : 'border-slate-100 dark:border-white/5 text-slate-700 dark:text-slate-400 hover:bg-brand-indigo/10'
                  }`}
                >
                  {c.day}
                  
                  {/* Tooltip on hover */}
                  {c.active && (
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2.5 py-1 rounded bg-slate-900 text-white text-[9px] font-bold whitespace-nowrap shadow-xl border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity z-50">
                      {c.label}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </GlassCard>

        </div>

        {/* RIGHT COLUMN: Interactive Exam list accordion cards (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {filteredExams.length === 0 ? (
            <GlassCard className="p-8 flex flex-col items-center justify-center gap-3 border border-slate-100 dark:border-white/5 text-center">
              <AlertCircle className="w-12 h-12 text-slate-400" />
              <h3 className="font-heading font-bold text-slate-800 dark:text-slate-200">No Exam Listings Found</h3>
              <p className="text-xs text-slate-500">Try adjusting your filters or search keywords.</p>
            </GlassCard>
          ) : (
            filteredExams.map((ex) => {
              const daysLeft = getDaysLeft(ex.date);
              const isExpanded = expandedExamId === ex.id;
              
              return (
                <GlassCard key={ex.id} className="p-6 border border-slate-100 dark:border-white/5 flex flex-col gap-4 text-left" hoverEffect={false}>
                  
                  {/* Title card row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white leading-tight">{ex.name}</h3>
                      <div className="flex flex-wrap gap-2 mt-1.5 text-[10px] font-bold">
                        <span className="px-2 py-0.5 rounded bg-brand-indigo/10 border border-brand-indigo/25 text-brand-indigo dark:text-brand-cyan">{ex.category}</span>
                        <span className="px-2 py-0.5 rounded bg-brand-pink/10 border border-brand-pink/25 text-brand-pink">Difficulty: {ex.difficulty}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      {/* countdown badge */}
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 font-bold">
                        <Clock className="w-4.5 h-4.5 text-brand-cyan" />
                        <span>{daysLeft} Days Left</span>
                      </div>

                      {/* save icon */}
                      <button
                        onClick={() => toggleSaveExam(ex.id)}
                        className="p-2 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-slate-800 text-slate-400 hover:text-brand-purple transition-all"
                        aria-label="Bookmark Exam"
                      >
                        <Bookmark className={`w-4 h-4 ${savedExams.includes(ex.id) ? 'fill-brand-purple text-brand-purple' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* brief info */}
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-white/5 pt-4">
                    <p className="font-bold text-slate-800 dark:text-slate-200">Eligibility & Admission Rules:</p>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">{ex.eligibility}</p>
                  </div>

                  {/* togglable syllabus details */}
                  {isExpanded && (
                    <div className="flex flex-col gap-4 border-t border-slate-100 dark:border-white/5 pt-4 animate-fade-in text-xs">
                      
                      {/* syllabus breakdowns */}
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200">Syllabus Breakdown (Topics):</p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
                          {ex.syllabus.map((s, sIdx) => (
                            <div key={sIdx} className="p-2.5 rounded bg-slate-100/50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
                              <p className="font-bold text-brand-purple dark:text-brand-cyan">{s.unit}</p>
                              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed mt-1">{s.topics}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* preparation strategy */}
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1"><Award className="w-4 h-4 text-brand-cyan" /> Expert Prep Directives:</p>
                        <p className="mt-1 text-slate-500 dark:text-slate-400 leading-relaxed">{ex.prepStrategy}</p>
                      </div>

                      {/* checklist persistent tracker */}
                      <div className="mt-2">
                        <p className="font-bold text-slate-800 dark:text-slate-200">Preparation Targets (Persistent):</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                          {ex.trackerItems.map((item) => {
                            const isDone = examTracker[item.id] || false;
                            return (
                              <div
                                key={item.id}
                                onClick={() => toggleExamTrackerItem(item.id)}
                                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                                  isDone
                                    ? 'bg-green-500/10 border-green-500/30 text-green-600 dark:text-green-400'
                                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-brand-slateLight/10 text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                <span className="text-[10px] font-semibold">{item.text}</span>
                                <div className="flex-shrink-0">
                                  {isDone ? <CheckSquare className="w-4 h-4 text-green-500" /> : <Square className="w-4 h-4 text-slate-400" />}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                    </div>
                  )}

                  {/* Toggle button */}
                  <button
                    onClick={() => handleToggleSyllabus(ex.id)}
                    className="w-full py-1 text-xs font-bold text-brand-indigo dark:text-brand-cyan hover:underline flex items-center justify-center gap-1.5"
                  >
                    {isExpanded ? (
                      <>Hide Details <ChevronUp className="w-4 h-4" /></>
                    ) : (
                      <>Expand Syllabus & Trackers <ChevronDown className="w-4 h-4" /></>
                    )}
                  </button>

                </GlassCard>
              );
            })
          )}

        </div>

      </div>

    </div>
  );
};
