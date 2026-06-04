import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Award, 
  BookOpen, 
  Calendar,
  Star,
  UserCheck,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Radar, RadialBar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { quizQuestions } from '../data/quizQuestions';
import { careersData } from '../data/careersData';

export const StreamSelection = () => {
  const { user, setUser } = useContext(AppContext);
  
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(Array(quizQuestions.length).fill(null));
  const [showResult, setShowResult] = useState(user.quizFinished);
  const [scores, setScores] = useState(user.streamScores || { science: 0, commerce: 0, humanities: 0 });
  const [bookingExpert, setBookingExpert] = useState(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const mockExperts = [
    { name: "Dr. Sunita Sen", specialty: "Science Electives & Engineering Pathways", experience: "15+ Yrs", rating: 4.9, cost: "Free (Hackathon Dev)", avatar: "SS" },
    { name: "Prof. Arvind Mehta", specialty: "Corporate Commerce & CA Strategy", experience: "12+ Yrs", rating: 4.8, cost: "Free (Hackathon Dev)", avatar: "AM" },
    { name: "Ms. Priya Deshmukh", specialty: "Humanities, Liberal Arts & UI/UX Designs", experience: "10+ Yrs", rating: 4.9, cost: "Free (Hackathon Dev)", avatar: "PD" }
  ];

  const handleOptionSelect = (optionIdx, score) => {
    const nextAnswers = [...answers];
    nextAnswers[currentStep] = { optionIdx, score };
    setAnswers(nextAnswers);
  };

  const handleNext = () => {
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Calculate final scores
      let finalScience = 0;
      let finalCommerce = 0;
      let finalHumanities = 0;

      answers.forEach((ans) => {
        if (ans && ans.score) {
          finalScience += ans.score.science || 0;
          finalCommerce += ans.score.commerce || 0;
          finalHumanities += ans.score.humanities || 0;
        }
      });

      // Normalize scores for the Radar Chart (out of 100)
      const maxPossibleScore = 18; // Approx max possible points in one stream
      const sciencePct = Math.min(Math.round((finalScience / maxPossibleScore) * 100), 100);
      const commercePct = Math.min(Math.round((finalCommerce / maxPossibleScore) * 100), 100);
      const humanitiesPct = Math.min(Math.round((finalHumanities / maxPossibleScore) * 100), 100);

      // Determine highest recommended stream
      let recommendedStream = "Science";
      let maxVal = Math.max(sciencePct, commercePct, humanitiesPct);
      if (maxVal === commercePct) recommendedStream = "Commerce";
      if (maxVal === humanitiesPct) recommendedStream = "Humanities";

      const finalScores = { science: sciencePct, commerce: commercePct, humanities: humanitiesPct };
      setScores(finalScores);
      setShowResult(true);

      // Update App Context State
      setUser(prev => ({
        ...prev,
        quizFinished: true,
        recommendedStream,
        streamScores: finalScores
      }));
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleResetQuiz = () => {
    setCurrentStep(0);
    setAnswers(Array(quizQuestions.length).fill(null));
    setShowResult(false);
    setScores({ science: 0, commerce: 0, humanities: 0 });
    setUser(prev => ({
      ...prev,
      quizFinished: false,
      recommendedStream: null,
      streamScores: { science: 0, commerce: 0, humanities: 0 }
    }));
  };

  const handleConfirmBooking = () => {
    setBookingConfirmed(true);
    setTimeout(() => {
      setBookingConfirmed(false);
      setBookingExpert(null);
    }, 4000);
  };

  // Compile Recharts Radar data
  const radarChartData = [
    { subject: 'Analytical', score: scores.science + 10, fullMark: 100 },
    { subject: 'Aptitude', score: Math.round((scores.science + scores.commerce) / 2), fullMark: 100 },
    { subject: 'Leadership', score: scores.commerce + 12, fullMark: 100 },
    { subject: 'Social', score: scores.humanities + 8, fullMark: 100 },
    { subject: 'Creative', score: scores.humanities + 20, fullMark: 100 }
  ];

  return (
    <div className="w-full flex flex-col gap-8 text-left p-6 lg:p-10 bg-slate-50 dark:bg-brand-dark/40 min-h-screen relative">
      
      {/* Header */}
      <div className="pb-6 border-b border-slate-200 dark:border-white/5">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Stream Selection Guidance 🎯
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Take our psychometric evaluation quiz to match with the most suitable academic stream and view advanced radar analytics.
        </p>
      </div>

      {!showResult ? (
        // --- QUIZ PANEL ---
        <div className="max-w-3xl mx-auto w-full flex flex-col gap-6 mt-4">
          
          {/* Progress bar */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Question {currentStep + 1} of {quizQuestions.length}</span>
              <span>{Math.round(((currentStep) / quizQuestions.length) * 100)}% Completed</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-white/5 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-brand-indigo to-brand-cyan transition-all duration-300"
                style={{ width: `${((currentStep + 1) / quizQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <GlassCard className="p-8 border border-brand-indigo/15 dark:border-white/5 relative z-10 shadow-2xl flex flex-col gap-6">
            <h2 className="font-heading text-xl font-bold text-slate-900 dark:text-white leading-snug">
              {quizQuestions[currentStep].question}
            </h2>

            {/* Options list */}
            <div className="flex flex-col gap-4">
              {quizQuestions[currentStep].options.map((opt, oIdx) => {
                const isSelected = answers[currentStep]?.optionIdx === oIdx;
                return (
                  <div
                    key={oIdx}
                    onClick={() => handleOptionSelect(oIdx, opt.score)}
                    className={`p-4 rounded-xl border text-sm font-semibold cursor-pointer transition-all active:scale-98 flex items-center justify-between ${
                      isSelected
                        ? 'bg-gradient-to-r from-brand-indigo/10 to-brand-cyan/15 border-brand-indigo dark:border-brand-cyan text-brand-indigo dark:text-brand-cyan ring-1 ring-brand-indigo'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-brand-slateLight/20 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{opt.text}</span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                      isSelected 
                        ? 'border-brand-indigo dark:border-brand-cyan bg-brand-indigo dark:bg-brand-cyan text-white' 
                        : 'border-slate-300 dark:border-slate-700'
                    }`}>
                      {isSelected && <span className="text-[10px]">✓</span>}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-white/5">
              <Button
                onClick={handlePrev}
                disabled={currentStep === 0}
                variant="secondary"
                size="sm"
                className="flex items-center gap-1.5"
              >
                <ChevronLeft className="w-4.5 h-4.5" /> Previous
              </Button>
              
              <Button
                onClick={handleNext}
                disabled={answers[currentStep] === null}
                variant="primary"
                size="sm"
                className="flex items-center gap-1.5"
              >
                {currentStep === quizQuestions.length - 1 ? 'Finish Assessment' : 'Next Question'}
                <ChevronRight className="w-4.5 h-4.5" />
              </Button>
            </div>

          </GlassCard>

        </div>
      ) : (
        // --- RESULT PANEL ---
        <div className="flex flex-col gap-8">
          
          {/* Main layout grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Recharts Personality Radar & Statistics (7 cols) */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <GlassCard className="p-6 border border-slate-100 dark:border-white/5" hoverEffect={false}>
                <div className="pb-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Personality Metrics Overview</h3>
                    <p className="text-xs text-slate-500">Psychometric mapping based on interest scores</p>
                  </div>
                  <Button onClick={handleResetQuiz} variant="secondary" size="sm" className="py-2 px-3 text-xs">
                    Retake Assessment
                  </Button>
                </div>

                {/* Radar Chart */}
                <div className="h-72 w-full flex justify-center items-center mt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarChartData}>
                      <PolarGrid stroke="rgba(255,255,255,0.06)" />
                      <PolarAngleAxis dataKey="subject" stroke="#64748B" fontSize={11} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748B" fontSize={9} />
                      <Radar name="Aptitude Matrix" dataKey="score" stroke="#818CF8" fill="#6366F1" fillOpacity={0.25} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </GlassCard>

              {/* Subject Breakdown percentages */}
              <GlassCard className="p-5 flex flex-col gap-4 border border-slate-100 dark:border-white/5" hoverEffect={false}>
                <h4 className="font-heading font-bold text-slate-900 dark:text-slate-200 text-sm">Affinity Level Breakdown</h4>
                
                <div className="flex flex-col gap-4">
                  {/* Science */}
                  <div className="flex flex-col gap-1.5 text-xs text-slate-500">
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-slate-800 dark:text-slate-200">Science stream affinity</span>
                      <span className="text-brand-purple">{scores.science}%</span>
                    </div>
                    <div className="w-full h-2 rounded bg-slate-200 dark:bg-white/5 overflow-hidden">
                      <div className="h-full bg-brand-purple rounded" style={{ width: `${scores.science}%` }}></div>
                    </div>
                  </div>

                  {/* Commerce */}
                  <div className="flex flex-col gap-1.5 text-xs text-slate-500">
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-slate-800 dark:text-slate-200">Commerce stream affinity</span>
                      <span className="text-brand-cyan">{scores.commerce}%</span>
                    </div>
                    <div className="w-full h-2 rounded bg-slate-200 dark:bg-white/5 overflow-hidden">
                      <div className="h-full bg-brand-cyan rounded" style={{ width: `${scores.commerce}%` }}></div>
                    </div>
                  </div>

                  {/* Humanities */}
                  <div className="flex flex-col gap-1.5 text-xs text-slate-500">
                    <div className="flex items-center justify-between font-semibold">
                      <span className="text-slate-800 dark:text-slate-200">Humanities stream affinity</span>
                      <span className="text-brand-pink">{scores.humanities}%</span>
                    </div>
                    <div className="w-full h-2 rounded bg-slate-200 dark:bg-white/5 overflow-hidden">
                      <div className="h-full bg-brand-pink rounded" style={{ width: `${scores.humanities}%` }}></div>
                    </div>
                  </div>
                </div>
              </GlassCard>

            </div>

            {/* Right: Recommended stream panel & Booking Counselor (5 cols) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Highlight Recommended Stream */}
              <GlassCard className="p-6 bg-gradient-to-tr from-brand-indigo/15 via-brand-purple/10 to-brand-cyan/5 border border-brand-indigo/35 shadow-2xl text-left" hoverEffect={false}>
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-brand-purple text-glow animate-bounce" />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-purple">Top Recommendation</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mt-2 leading-none">
                  {user.recommendedStream} Stream
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
                  Based on your affinity responses, your personality matrix exhibits robust parameters in {user.recommendedStream === 'Science' ? 'analytical and computational logic.' : user.recommendedStream === 'Commerce' ? 'quantitative budgeting and organizational coordination.' : 'visual creativity, verbal debate, and social psychological research.'}
                </p>
                
                <hr className="border-brand-indigo/20 my-4" />
                
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Top Suited Careers</p>
                  <div className="flex flex-wrap gap-2">
                    {user.recommendedStream && careersData[user.recommendedStream.toLowerCase()]?.map((c, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-lg bg-white/40 dark:bg-brand-slateLight/50 text-xs font-semibold text-slate-800 dark:text-slate-200 border border-brand-indigo/20 shadow-sm">
                        {c.title}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>

              {/* counselor booking section */}
              <GlassCard className="p-6 border border-slate-100 dark:border-white/5 text-left" hoverEffect={false}>
                <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                  <UserCheck className="w-5 h-5 text-brand-cyan" /> Schedule Counselor Session
                </h3>
                
                <div className="flex flex-col gap-4 mt-4">
                  {mockExperts.map((exp, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-100/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-between text-xs gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-brand-purple flex items-center justify-center text-white text-xs font-bold shadow flex-shrink-0">
                          {exp.avatar}
                        </div>
                        <div className="truncate text-left">
                          <p className="font-bold text-slate-800 dark:text-slate-200 truncate">{exp.name}</p>
                          <p className="text-[10px] text-slate-400 truncate">{exp.specialty}</p>
                        </div>
                      </div>
                      <Button
                        onClick={() => setBookingExpert(exp)}
                        variant="secondary"
                        size="sm"
                        className="py-1 px-2.5 text-[10px] font-bold flex-shrink-0 border-brand-purple"
                      >
                        Book
                      </Button>
                    </div>
                  ))}
                </div>
              </GlassCard>

            </div>

          </div>

          {/* Modal booking window popup */}
          {bookingExpert && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
              <div 
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setBookingExpert(null)}
              />
              <GlassCard className="w-full max-w-md p-6 border border-brand-indigo/35 shadow-2xl relative z-10 bg-white dark:bg-brand-dark flex flex-col gap-5 text-left" hoverEffect={false}>
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/5">
                  <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">Confirm Booking Session</h3>
                  <button onClick={() => setBookingExpert(null)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><X className="w-5 h-5 text-slate-500" /></button>
                </div>

                {!bookingConfirmed ? (
                  <>
                    <div className="p-4 rounded-xl bg-slate-100 dark:bg-white/5 flex items-center gap-3 text-xs">
                      <div className="w-10 h-10 rounded-full bg-brand-purple flex items-center justify-center text-white font-bold shadow text-sm">
                        {bookingExpert.avatar}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 dark:text-slate-200">{bookingExpert.name}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{bookingExpert.specialty}</p>
                        <p className="text-[10px] text-brand-purple font-semibold mt-1">Rating: {bookingExpert.rating} ★ ({bookingExpert.experience} Experience)</p>
                      </div>
                    </div>
                    
                    <div className="text-xs text-slate-500 flex flex-col gap-2">
                      <p className="flex items-center gap-1.5"><Calendar className="w-4 h-4 text-brand-cyan" /> Target Slot: Tomorrow, 4:00 PM - 4:45 PM (Virtual)</p>
                      <p className="flex items-center gap-1.5"><Award className="w-4 h-4 text-brand-cyan" /> Consulting Fee: {bookingExpert.cost}</p>
                    </div>

                    <Button onClick={handleConfirmBooking} variant="primary" size="md" className="w-full mt-2">
                      Confirm Video Appointment
                    </Button>
                  </>
                ) : (
                  <div className="p-8 flex flex-col items-center justify-center gap-3 text-center">
                    <CheckCircle className="w-14 h-14 text-green-500 animate-bounce" />
                    <h4 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Appointment Confirmed!</h4>
                    <p className="text-xs text-slate-500">A calendar link and Zoom details have been dispatched to your registered address.</p>
                  </div>
                )}
              </GlassCard>
            </div>
          )}

        </div>
      )}

    </div>
  );
};

// Quick X Close Icon helper since X was not imported
const X = ({ className, onClick }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    className={className}
    onClick={onClick}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);
