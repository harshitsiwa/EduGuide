import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { 
  Sparkles, 
  Compass, 
  BookOpen, 
  GraduationCap, 
  Bookmark, 
  Clock, 
  TrendingUp, 
  Award, 
  CheckCircle,
  HelpCircle,
  Calendar
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { examsData } from '../data/examsData';
import { careersData, allCareersList } from '../data/careersData';
import { collegesData } from '../data/collegesData';

export const Dashboard = () => {
  const { 
    setActivePage, 
    user, 
    savedRoadmaps, 
    savedColleges, 
    savedExams 
  } = useContext(AppContext);

  // Skills growth mock dataset
  const skillsProgressData = [
    { name: 'Jan', Score: 30 },
    { name: 'Feb', Score: 42 },
    { name: 'Mar', Score: 50 },
    { name: 'Apr', Score: 68 },
    { name: 'May', Score: 85 },
    { name: 'Jun', Score: 92 }
  ];

  // Calculate countdown days
  const getDaysLeft = (examDateStr) => {
    const today = new Date("2026-05-23"); // Hardcoded local mock date from metadata
    const examDate = new Date(examDateStr);
    const diffTime = examDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Get matching user careers
  const recommendedStreamLower = user.recommendedStream ? user.recommendedStream.toLowerCase() : null;
  const filteredCareers = recommendedStreamLower && careersData[recommendedStreamLower] 
    ? careersData[recommendedStreamLower]
    : allCareersList.slice(0, 2);

  // Get active exam targets
  const relevantExams = user.recommendedStream 
    ? examsData.filter(e => e.stream.toLowerCase() === user.recommendedStream.toLowerCase())
    : examsData.slice(0, 2);

  // Fetch bookmarks
  const pinnedCareers = allCareersList.filter(c => savedRoadmaps.includes(c.id));
  const pinnedColleges = collegesData.filter(c => savedColleges.includes(c.id));
  const pinnedExams = examsData.filter(e => savedExams.includes(e.id));

  return (
    <div className="w-full flex flex-col gap-6 text-left p-6 lg:p-10 bg-slate-50 dark:bg-brand-dark/40 min-h-screen">
      
      {/* 1. Header Hero Widget */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Welcome back, <span className="bg-gradient-to-r from-brand-indigo to-brand-cyan bg-clip-text text-transparent text-glow">{user.name}</span>! 🎓
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Here is your personalized academic dashboard showing recommendations and target deadlines.
          </p>
        </div>
        
        {/* Quick Quiz CTA if not done */}
        {!user.quizFinished && (
          <div className="p-3 rounded-2xl bg-brand-indigo/10 dark:bg-brand-cyan/10 border border-brand-indigo/20 dark:border-brand-cyan/20 flex items-center gap-3 animate-pulse">
            <Sparkles className="w-5 h-5 text-brand-purple dark:text-brand-cyan" />
            <div className="text-left text-xs">
              <p className="font-bold text-brand-slate dark:text-slate-200">Assessment Pending</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Unlock custom matching</p>
            </div>
            <Button onClick={() => setActivePage('stream-selection')} variant="primary" size="sm" className="py-2.5">
              Take Quiz
            </Button>
          </div>
        )}
      </div>

      {/* 2. Main Analytics grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Main analytical widgets & graphs (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Top Row: Quick status cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Assessment Completion Card */}
            <GlassCard className="p-5 flex flex-col gap-3 relative border border-slate-100 dark:border-white/5" hoverEffect={true}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Assessment Status</span>
                <Sparkles className="w-5 h-5 text-brand-purple" />
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  {user.quizFinished ? '100%' : '0%'}
                </span>
                <span className="text-xs text-slate-500">Complete</span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {user.quizFinished ? `Matched with ${user.recommendedStream}` : 'Take psychometric quiz'}
              </p>
            </GlassCard>

            {/* Target Exams Clock */}
            <GlassCard className="p-5 flex flex-col gap-3 relative border border-slate-100 dark:border-white/5" hoverEffect={true}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Saved Exams</span>
                <BookOpen className="w-5 h-5 text-brand-cyan" />
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  {savedExams.length}
                </span>
                <span className="text-xs text-slate-500">Tracked</span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                {relevantExams.length} relevant upcoming exams
              </p>
            </GlassCard>

            {/* Pinned Colleges Card */}
            <GlassCard className="p-5 flex flex-col gap-3 relative border border-slate-100 dark:border-white/5" hoverEffect={true}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Bookmarked Colleges</span>
                <GraduationCap className="w-5 h-5 text-brand-pink" />
              </div>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                  {savedColleges.length}
                </span>
                <span className="text-xs text-slate-500">Pinned</span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">
                Out of {collegesData.length} indexed campuses
              </p>
            </GlassCard>

          </div>

          {/* Recharts Area Chart Widget */}
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5" hoverEffect={false}>
            <div className="flex items-center justify-between pb-6">
              <div>
                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Active Skills Development</h3>
                <p className="text-xs text-slate-500">Track monthly portfolio/technical skillset metrics</p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-brand-indigo/10 border border-brand-indigo/20 text-xs font-semibold text-brand-indigo dark:text-brand-cyan">
                <TrendingUp className="w-4 h-4" /> +17.5% Growth
              </div>
            </div>

            {/* Recharts Container */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={skillsProgressData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="name" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                      borderColor: 'rgba(99, 102, 241, 0.3)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }} 
                  />
                  <Area type="monotone" dataKey="Score" stroke="#6366F1" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* Recommended Careers Widget */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Recommended Career Portfolios</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredCareers.map((car, idx) => (
                <GlassCard 
                  key={idx} 
                  className="p-5 flex flex-col gap-4 border border-slate-100 dark:border-white/5 relative cursor-pointer"
                  onClick={() => setActivePage('career-roadmap')}
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded bg-brand-indigo/10 border border-brand-indigo/25 text-[10px] font-bold text-brand-indigo dark:text-brand-cyan">
                      {car.stream} Stream
                    </span>
                    <Compass className="w-5 h-5 text-slate-400 hover:text-brand-purple transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-slate-900 dark:text-slate-100 text-sm leading-snug">{car.title}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-1.5 truncate-2-lines line-clamp-2 h-8">
                      {car.description}
                    </p>
                  </div>
                  <div className="border-t border-slate-100 dark:border-white/5 pt-3 flex flex-wrap gap-1.5">
                    {car.skills.slice(0, 3).map((sk, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/5 text-[9px] font-semibold text-slate-600 dark:text-slate-400">
                        {sk}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Deadlines, Lists & quick actions (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Exam Deadlines Countdown */}
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5" hoverEffect={false}>
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-white/5">
              <Clock className="w-5 h-5 text-brand-cyan" />
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">Exam Deadlines</h3>
            </div>
            
            <div className="flex flex-col gap-4 mt-4">
              {relevantExams.map((ex, idx) => {
                const days = getDaysLeft(ex.date);
                const isUrgent = days <= 30;
                return (
                  <div key={idx} className="flex items-center justify-between gap-3 text-left">
                    <div className="truncate flex-1">
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{ex.name}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{ex.category} • {ex.date}</p>
                    </div>
                    <div className={`px-2.5 py-1.5 rounded-xl border flex flex-col items-center justify-center flex-shrink-0 ${
                      isUrgent 
                        ? 'bg-red-500/10 border-red-500/30 text-red-500 animate-pulse' 
                        : 'bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan'
                    }`}>
                      <span className="text-xs font-extrabold">{days}</span>
                      <span className="text-[7px] font-bold uppercase">Days</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Bookmarks Quick List */}
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5" hoverEffect={false}>
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-white/5">
              <Bookmark className="w-5 h-5 text-brand-pink" />
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">Bookmarked Items</h3>
            </div>
            
            <div className="flex flex-col gap-4 mt-4 text-xs">
              
              {/* Pinned Roadmaps */}
              <div>
                <p className="font-bold text-slate-400 uppercase tracking-wider text-[9px] mb-2">Saved Roadmaps ({pinnedCareers.length})</p>
                {pinnedCareers.length === 0 ? (
                  <p className="text-slate-500 dark:text-slate-500 italic text-[11px]">No roadmaps saved yet.</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {pinnedCareers.map((c, i) => (
                      <div 
                        key={i} 
                        onClick={() => setActivePage('career-roadmap')}
                        className="p-2 rounded bg-slate-100 dark:bg-white/5 hover:bg-brand-indigo/10 hover:text-brand-indigo dark:hover:text-brand-cyan cursor-pointer transition-colors font-semibold truncate"
                      >
                        {c.title}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Pinned Colleges */}
              <div className="mt-2">
                <p className="font-bold text-slate-400 uppercase tracking-wider text-[9px] mb-2">Saved Colleges ({pinnedColleges.length})</p>
                {pinnedColleges.length === 0 ? (
                  <p className="text-slate-500 dark:text-slate-500 italic text-[11px]">No colleges saved yet.</p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {pinnedColleges.map((c, i) => (
                      <div 
                        key={i} 
                        onClick={() => setActivePage('college-cutoffs')}
                        className="p-2 rounded bg-slate-100 dark:bg-white/5 hover:bg-brand-indigo/10 hover:text-brand-indigo dark:hover:text-brand-cyan cursor-pointer transition-colors font-semibold truncate"
                      >
                        {c.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          </GlassCard>

          {/* Quick Guidance Tips */}
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5 bg-gradient-to-tr from-brand-indigo/10 via-brand-purple/10 to-brand-cyan/5" hoverEffect={true}>
            <h3 className="font-heading font-bold text-sm text-brand-indigo dark:text-brand-cyan flex items-center gap-1.5">
              <Award className="w-5 h-5 text-glow" /> Quick Counselor Tip
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
              "For candidates targeting CS programs in premier campuses, review the 5-year closing rank trends under the OBC and General segments. High-fidelity area graphs are critical to gauge seat boundaries."
            </p>
            <div className="mt-4 flex gap-2">
              <Button onClick={() => setActivePage('college-cutoffs')} variant="outline" size="sm" className="w-full text-xs py-2">
                Analyze Cutoffs
              </Button>
            </div>
          </GlassCard>

        </div>

      </div>

    </div>
  );
};
