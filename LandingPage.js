import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { GlassCard } from '../components/ui/GlassCard';
import { 
  Sparkles, 
  Compass, 
  BookOpen, 
  GraduationCap, 
  ChevronRight, 
  UserCheck, 
  TrendingUp, 
  Search,
  Star,
  Award,
  Globe,
  BookOpenCheck,
  ChevronLeft
} from 'lucide-react';
import { Footer } from '../components/Footer';

export const LandingPage = () => {
  const { setActivePage, user } = useContext(AppContext);
  
  const services = [
    {
      icon: Sparkles,
      title: "Stream Selection Guidance",
      desc: "Struggling to pick between Science, Commerce, or Humanities? Take our scientific assessment quiz matching interest, aptitude, and quantitative scores.",
      color: "from-blue-500 to-indigo-600",
      glow: "shadow-blue-500/10",
      page: "stream-selection"
    },
    {
      icon: Compass,
      title: "Career Roadmap Builder",
      desc: "Visualize your entire career journey. From class 11 electives, degree levels, target software suites, to standard entry-level salary growth lines.",
      color: "from-purple-500 to-pink-600",
      glow: "shadow-purple-500/10",
      page: "career-roadmap"
    },
    {
      icon: BookOpen,
      title: "Entrance Exam Guidance",
      desc: "Search, filter, and track major entrance exams. View syllabus breakdowns, countdown days, checklist targets, and preparation calendars.",
      color: "from-cyan-500 to-teal-600",
      glow: "shadow-cyan-500/10",
      page: "entrance-exams"
    },
    {
      icon: GraduationCap,
      title: "College Cutoff Analysis",
      desc: "Analyze closing cutoff ranks from the last 5 years across categories (General, OBC, SC/ST) and estimate admission probabilities with rank inputs.",
      color: "from-indigo-500 to-cyan-600",
      glow: "shadow-indigo-500/10",
      page: "college-cutoffs"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Take Assessment Quiz",
      desc: "Answer analytical, creative, and interest rating questions."
    },
    {
      number: "02",
      title: "Get Personalized Insights",
      desc: "Instantly view your recommended curriculum stream and Radar chart metrics."
    },
    {
      number: "03",
      title: "Explore Career Paths",
      desc: "Browse high-fidelity portfolios and career opportunities."
    },
    {
      number: "04",
      title: "Build Your Roadmap",
      desc: "Expand stages, track certifications, and check salary lines."
    },
    {
      number: "05",
      title: "Track Progress",
      desc: "Tick exam syllabus checkpoints and manage mock dates easily."
    }
  ];

  const stats = [
    { value: "150+", label: "Career Paths Covered", sub: "Science, Commerce & Humanities" },
    { value: "40+", label: "Entrance Exams Database", sub: "JEE, NEET, CLAT, NID & more" },
    { value: "1,200+", label: "College Cutoff Trends", sub: "IITs, NITs, BITS, DTU & state lists" },
    { value: "98.4%", label: "Student Satisfaction", sub: "Based on 15,000+ graduates" }
  ];

  const testimonials = [
    {
      name: "Rohan Sharma",
      role: "Class 12 Science Student",
      quote: "I was extremely confused between Computer Science and Electrical Engineering. The roadmap builder explained exactly what skills are needed, what certs to get in college, and the Recharts salary graph really helped clarify mid-career growth!",
      rating: 5,
      avatar: "R"
    },
    {
      name: "Ananya Iyer",
      role: "B.Com Graduate (Pivoting)",
      quote: "EduGuide's AI Career Assistant answered all my queries about moving from accounting to investment banking. The visual cutoff filters and comparison tables are premium! Felt like having a professional advisor next to me.",
      rating: 5,
      avatar: "A"
    },
    {
      name: "Karan Johar",
      role: "UI/UX Professional",
      quote: "The visual aesthetic is superb! The glassmorphism card layouts, interactive radar charts, and smooth timeline connectors feel extremely premium and modern. An awesome hackathon-grade platform.",
      rating: 5,
      avatar: "K"
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial(prev => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleCTA = () => {
    if (user.isLoggedIn) {
      setActivePage('dashboard');
    } else {
      setActivePage('auth');
    }
  };

  return (
    <div className="w-full flex flex-col relative overflow-hidden bg-slate-50 dark:bg-brand-dark">
      
      {/* Decorative Floating Blobs */}
      <div className="absolute top-40 left-10 w-72 h-72 rounded-full bg-brand-purple/20 blur-[100px] animate-blob" />
      <div className="absolute top-80 right-20 w-80 h-80 rounded-full bg-brand-cyan/20 blur-[120px] animate-blob-reverse" />
      <div className="absolute bottom-80 left-1/3 w-96 h-96 rounded-full bg-brand-pink/15 blur-[140px] animate-blob" />

      {/* 1. HERO SECTION */}
      <section className="relative w-full max-w-7xl mx-auto px-6 pt-16 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[80vh]">
        
        {/* Left Intro text */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-left relative z-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-indigo/10 dark:bg-brand-cyan/10 border border-brand-indigo/25 dark:border-brand-cyan/25 text-brand-indigo dark:text-brand-cyan text-xs font-bold w-fit animate-pulse">
            <Sparkles className="w-4.5 h-4.5 text-glow" /> AI-Powered Career Platform v2.0
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Discover Your Ideal <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan bg-clip-text text-transparent text-glow">
              Career Path
            </span> with AI
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            EduGuide coordinates scientific stream selections, interactive job roadmaps, entrance exams tracker sheets, and previous year cutoff trends to navigate your educational milestones seamlessly.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Button onClick={handleCTA} variant="primary" size="lg" className="shadow-2xl">
              Get Started Now <ChevronRight className="w-5 h-5 ml-1 animate-pulse" />
            </Button>
            <Button onClick={() => setActivePage('entrance-exams')} variant="secondary" size="lg">
              Explore Careers
            </Button>
          </div>

          {/* Floating feature pills */}
          <div className="flex flex-wrap gap-4 mt-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-sm">
              <UserCheck className="w-4 h-4 text-brand-indigo" /> Psychometric Evaluation
            </span>
            <span className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-sm">
              <TrendingUp className="w-4 h-4 text-brand-purple" /> Salary Analytics
            </span>
            <span className="flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-sm">
              <Search className="w-4 h-4 text-brand-cyan" /> Predictive Cutoffs
            </span>
          </div>

        </div>

        {/* Right Dashboard Mockup */}
        <div className="lg:col-span-5 relative z-10 flex justify-center">
          <div className="relative w-full max-w-[460px] aspect-[9/10] rounded-3xl p-1.5 bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-cyan shadow-2xl shadow-brand-purple/20">
            
            {/* Visual Glass Frame */}
            <div className="w-full h-full rounded-[22px] bg-slate-900 overflow-hidden flex flex-col p-4 relative">
              
              {/* Header inside mockup */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                </div>
                <div className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] text-slate-400 font-mono">
                  eduguide.ai/dashboard
                </div>
                <div className="w-5 h-5 rounded bg-slate-800"></div>
              </div>

              {/* Mockup content */}
              <div className="flex-1 py-4 flex flex-col gap-4 overflow-y-auto select-none">
                
                {/* Mini Profile Widget */}
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-brand-cyan flex items-center justify-center text-slate-900 text-xs font-bold shadow-lg">
                      JD
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Student Profile</p>
                      <p className="text-xs font-bold text-slate-200">John Doe (Class 12)</p>
                    </div>
                  </div>
                  <div className="px-2 py-0.5 rounded bg-brand-cyan/20 border border-brand-cyan/30 text-[9px] text-brand-cyan font-bold">
                    92% Complete
                  </div>
                </div>

                {/* Radar Mock Chart Card */}
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/50 flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-300">Stream Affinity Chart</span>
                    <span className="text-[9px] text-brand-purple font-semibold">Science Core</span>
                  </div>
                  {/* Mock SVG representing a Radar Chart */}
                  <div className="h-28 w-full flex items-center justify-center bg-slate-950/50 rounded-lg relative overflow-hidden">
                    <svg className="w-24 h-24 stroke-slate-800 fill-none" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" strokeWidth="1" strokeDasharray="3 3"/>
                      <circle cx="50" cy="50" r="25" strokeWidth="1" strokeDasharray="3 3"/>
                      <circle cx="50" cy="50" r="10" strokeWidth="1" strokeDasharray="3 3"/>
                      <polygon points="50,15 85,38 75,78 25,78 15,38" strokeWidth="0.5" stroke="rgba(255,255,255,0.1)"/>
                      <polygon points="50,22 80,42 70,68 35,72 22,46" strokeWidth="1.5" stroke="#6366F1" fill="rgba(99,102,241,0.2)"/>
                      <circle cx="50" cy="22" r="2" fill="#06B6D4" />
                      <circle cx="80" cy="42" r="2" fill="#06B6D4" />
                      <circle cx="70" cy="68" r="2" fill="#06B6D4" />
                      <circle cx="35" cy="72" r="2" fill="#06B6D4" />
                      <circle cx="22" cy="46" r="2" fill="#06B6D4" />
                    </svg>
                    <div className="absolute top-1 left-2 text-[8px] text-slate-500">Analytical</div>
                    <div className="absolute bottom-1 right-2 text-[8px] text-slate-500">Aptitude</div>
                    <div className="absolute bottom-1 left-2 text-[8px] text-slate-500">Creative</div>
                  </div>
                </div>

                {/* mini roadmap widgets */}
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/50 flex flex-col gap-1">
                    <span className="text-[9px] text-slate-400">Target Role</span>
                    <span className="text-[11px] font-bold text-slate-200 truncate">AI Engineer</span>
                    <div className="w-full bg-slate-700 h-1 rounded-full mt-1.5 overflow-hidden">
                      <div className="w-[75%] h-full bg-gradient-to-r from-brand-indigo to-brand-cyan rounded-full"></div>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/50 flex flex-col gap-1">
                    <span className="text-[9px] text-slate-400">JEE Countdown</span>
                    <span className="text-[11px] font-bold text-brand-cyan animate-pulse">16 Days Left</span>
                    <span className="text-[8px] text-slate-500 truncate">June 8, 2026</span>
                  </div>
                </div>

                {/* mini college selector widget */}
                <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-between text-left">
                  <div>
                    <p className="text-[9px] text-slate-400">Predictive Probability</p>
                    <p className="text-xs font-bold text-slate-200">IIT Bombay (CSE Branch)</p>
                  </div>
                  <div className="px-2 py-1 rounded bg-green-500/10 border border-green-500/30 text-[10px] text-green-400 font-bold">
                    84% Chance
                  </div>
                </div>

              </div>

              {/* Footer inside mockup */}
              <div className="h-2 w-1/3 bg-slate-800 rounded-full mx-auto mt-2"></div>
            </div>

          </div>
        </div>

      </section>

      {/* 2. FEATURES SECTION */}
      <section id="features" className="w-full max-w-7xl mx-auto px-6 py-24 border-t border-slate-200 dark:border-slate-800 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Comprehensive <span className="bg-gradient-to-r from-brand-indigo to-brand-purple bg-clip-text text-transparent">Educational Services</span>
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            We provide specialized frontend analytics widgets guiding students from stream selection to entrance exams, and college choices.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <GlassCard 
                key={i} 
                className={`p-6 flex flex-col gap-5 text-left border border-white/20 dark:border-brand-slateLight/10 shadow-lg relative cursor-pointer group`}
                onClick={() => setActivePage(svc.page)}
              >
                {/* Accent Icon wrapper */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${svc.color} flex items-center justify-center shadow-lg ${svc.glow} text-white group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-heading text-lg font-bold text-slate-950 dark:text-slate-100 group-hover:text-brand-purple dark:group-hover:text-brand-cyan transition-colors">
                  {svc.title}
                </h3>
                
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {svc.desc}
                </p>

                <div className="flex items-center gap-1 text-xs font-bold text-brand-indigo dark:text-brand-cyan mt-2">
                  Launch Portal <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </GlassCard>
            );
          })}
        </div>

      </section>

      {/* 3. HOW IT WORKS SECTION (TIMELINE) */}
      <section id="how-it-works" className="w-full bg-white/40 dark:bg-brand-darker/30 py-24 border-t border-b border-slate-200 dark:border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-20 flex flex-col gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              The Path to <span className="bg-gradient-to-r from-brand-purple to-brand-cyan bg-clip-text text-transparent">Academic Success</span>
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400">
              An organized horizontal roadmap to identify your potential and track every milestone.
            </p>
          </div>

          {/* Connected timeline nodes */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
            
            {/* Horizontal Line Connector (Desktop only) */}
            <div className="hidden md:block absolute top-7 left-12 right-12 h-1 bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan/30 rounded z-0"></div>

            {steps.map((st, i) => (
              <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left gap-4 relative z-10 group">
                
                {/* Node circle */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-slate-900 to-slate-800 dark:from-brand-slateLight dark:to-brand-dark text-brand-cyan font-heading text-lg font-bold border-2 border-brand-indigo flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:border-brand-cyan transition-all">
                  {st.number}
                </div>

                <div className="flex flex-col gap-1 px-2">
                  <h4 className="font-heading font-bold text-slate-900 dark:text-slate-200 group-hover:text-brand-purple dark:group-hover:text-brand-cyan transition-colors">
                    {st.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {st.desc}
                  </p>
                </div>

              </div>
            ))}

          </div>

          {/* Quick CTA bottom */}
          <div className="mt-16 flex justify-center">
            <Button onClick={handleCTA} variant="primary" size="md">
              Start Assessment Quiz
            </Button>
          </div>

        </div>
      </section>

      {/* 4. STATISTICS SECTION */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((st, i) => (
            <GlassCard key={i} className="p-6 flex flex-col gap-2 text-center" hoverEffect={true}>
              <span className="font-heading text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan bg-clip-text text-transparent text-glow animate-pulse">
                {st.value}
              </span>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-2">
                {st.label}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {st.sub}
              </span>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="w-full bg-white/40 dark:bg-brand-darker/30 py-24 border-t border-b border-slate-200 dark:border-slate-800 relative z-10">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col gap-8">
          
          {/* Section header */}
          <div className="flex flex-col gap-2 mb-4">
            <div className="flex items-center justify-center gap-1">
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
              <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
              Loved by <span className="text-brand-purple">Students & Developers</span>
            </h2>
          </div>

          {/* Testimonial slider card */}
          <div className="relative min-h-[220px]">
            <GlassCard 
              className="p-8 md:p-10 border border-brand-indigo/15 dark:border-white/5 relative z-10 animate-fade-in shadow-2xl flex flex-col gap-4 text-left"
              hoverEffect={false}
            >
              {/* Quote */}
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 italic leading-relaxed">
                "{testimonials[activeTestimonial].quote}"
              </p>

              {/* Student Bio */}
              <div className="flex items-center gap-4 mt-4 border-t border-slate-200 dark:border-white/5 pt-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-indigo to-brand-cyan text-white font-heading font-extrabold flex items-center justify-center shadow-md">
                  {testimonials[activeTestimonial].avatar}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-slate-900 dark:text-slate-100 text-sm">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {testimonials[activeTestimonial].role}
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Slider controls */}
          <div className="flex items-center justify-center gap-4 mt-2">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-white dark:bg-brand-slateLight border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-bold text-slate-500">
              {activeTestimonial + 1} / {testimonials.length}
            </span>
            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-white dark:bg-brand-slateLight border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>

      {/* 6. FOOTER */}
      <Footer />

    </div>
  );
};
