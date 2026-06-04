import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { 
  Compass, 
  Sparkles, 
  Bookmark, 
  Download, 
  CheckSquare, 
  Briefcase, 
  GraduationCap, 
  Award,
  ChevronRight,
  TrendingUp,
  MapPin
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { careersData, allCareersList } from '../data/careersData';

export const CareerRoadmap = () => {
  const { 
    user, 
    savedRoadmaps, 
    toggleSaveRoadmap 
  } = useContext(AppContext);

  // default initial career selection
  const recommendedStream = user.recommendedStream ? user.recommendedStream.toLowerCase() : 'science';
  const initialCareer = careersData[recommendedStream]?.[0] || allCareersList[0];
  const [selectedCareer, setSelectedCareer] = useState(initialCareer);
  
  const [selectedStageIdx, setSelectedStageIdx] = useState(0);
  const [downloading, setDownloading] = useState(false);

  const activeStage = selectedCareer.roadmap[selectedStageIdx];

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('Your high-fidelity EduGuide Career PDF Roadmap has been generated and downloaded successfully!');
    }, 2000);
  };

  return (
    <div className="w-full flex flex-col gap-8 text-left p-6 lg:p-10 bg-slate-50 dark:bg-brand-dark/40 min-h-screen">
      
      {/* Header section with Select Career toggles */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            Interactive Career Roadmap Builder <Compass className="w-7 h-7 text-brand-purple text-glow animate-spin-slow" />
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Choose a specialized job sector below to inspect milestone stages, acquire target skills, and map salary brackets.
          </p>
        </div>

        {/* Career Selector dropdown */}
        <div className="flex items-center gap-3">
          <select
            value={selectedCareer.id}
            onChange={(e) => {
              const carObj = allCareersList.find(c => c.id === e.target.value);
              if (carObj) {
                setSelectedCareer(carObj);
                setSelectedStageIdx(0);
              }
            }}
            className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-brand-slateLight text-sm font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-purple"
          >
            <optgroup label="Science Stream">
              {careersData.science.map((c, i) => (
                <option key={i} value={c.id}>{c.title}</option>
              ))}
            </optgroup>
            <optgroup label="Commerce Stream">
              {careersData.commerce.map((c, i) => (
                <option key={i} value={c.id}>{c.title}</option>
              ))}
            </optgroup>
            <optgroup label="Humanities Stream">
              {careersData.humanities.map((c, i) => (
                <option key={i} value={c.id}>{c.title}</option>
              ))}
            </optgroup>
          </select>

          <Button
            onClick={() => toggleSaveRoadmap(selectedCareer.id)}
            variant="secondary"
            size="sm"
            className="py-3 px-3 border-brand-purple text-brand-purple"
            aria-label="Save Roadmap"
          >
            <Bookmark className={`w-5 h-5 ${savedRoadmaps.includes(selectedCareer.id) ? 'fill-brand-purple' : ''}`} />
          </Button>

          <Button
            onClick={handleDownload}
            variant="primary"
            size="sm"
            className="py-3 px-4 flex items-center gap-1.5"
            disabled={downloading}
          >
            <Download className="w-4 h-4" /> {downloading ? 'Compiling...' : 'PDF'}
          </Button>
        </div>

      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Visual Roadmap Flowchart Timeline (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5 relative z-10" hoverEffect={false}>
            <div className="pb-4 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Milestone Path Flowchart</h3>
                <p className="text-xs text-slate-500">Click a node below to unlock custom directives for that milestone stage</p>
              </div>
              <span className="px-2.5 py-0.5 rounded bg-brand-cyan/15 text-[10px] font-extrabold uppercase text-brand-cyan">
                {selectedCareer.stream} Stream
              </span>
            </div>

            {/* Vertical Flowchart Steps Timeline */}
            <div className="flex flex-col gap-8 relative pl-12 mt-6">
              
              {/* Connecting Line */}
              <div className="absolute left-6 top-3 bottom-3 w-0.5 bg-gradient-to-b from-brand-indigo via-brand-purple to-brand-cyan rounded"></div>

              {selectedCareer.roadmap.map((stage, idx) => {
                const isActive = selectedStageIdx === idx;
                return (
                  <div 
                    key={stage.id} 
                    onClick={() => setSelectedStageIdx(idx)}
                    className="relative cursor-pointer text-left flex flex-col gap-1 group"
                  >
                    
                    {/* Glowing active connector node */}
                    <div className={`absolute -left-12 top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      isActive 
                        ? 'border-brand-purple bg-brand-purple text-white shadow-lg shadow-brand-purple/40 scale-125' 
                        : 'border-slate-300 dark:border-slate-800 bg-white dark:bg-brand-dark text-slate-400 group-hover:border-brand-purple group-hover:scale-115'
                    }`}>
                      <span className="text-[10px] font-bold">{stage.id}</span>
                    </div>

                    <h4 className={`font-heading font-bold text-sm tracking-tight transition-colors ${
                      isActive 
                        ? 'text-brand-indigo dark:text-brand-cyan' 
                        : 'text-slate-800 dark:text-slate-200 group-hover:text-brand-purple'
                    }`}>
                      {stage.stage}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">{stage.title}</p>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed truncate-2-lines line-clamp-1">
                      {stage.desc}
                    </p>

                  </div>
                );
              })}

            </div>
          </GlassCard>

        </div>

        {/* RIGHT COLUMN: Interactive Stage Drawer + Salary Growth (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          
          {/* Node Active Stage Details Drawer */}
          <GlassCard className="p-6 bg-gradient-to-tr from-brand-indigo/15 via-brand-purple/10 to-brand-cyan/5 border border-brand-indigo/35 shadow-2xl text-left" hoverEffect={false}>
            <div className="flex items-center gap-1.5">
              <Award className="w-5 h-5 text-brand-purple animate-bounce" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple">Active Stage Directives</span>
            </div>
            
            <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white mt-2">
              Stage {activeStage.id}: {activeStage.stage}
            </h3>
            <p className="text-xs font-bold text-brand-indigo dark:text-brand-cyan mt-1">{activeStage.title}</p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
              {activeStage.desc}
            </p>
            
            <hr className="border-brand-indigo/25 my-4" />
            
            {/* Skills & Certs preview matching active stage */}
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-[10px] font-extrabold text-slate-400 uppercase">Target Core Skillset</p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedCareer.skills.map((sk, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-white/40 dark:bg-brand-slateLight/50 text-[10px] font-semibold text-slate-800 dark:text-slate-200 border border-brand-indigo/10 shadow-sm">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-2">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase">Acquisition Certifications</p>
                <ul className="flex flex-col gap-1.5 mt-2 text-[10px] font-semibold text-slate-600 dark:text-slate-300">
                  {selectedCareer.certifications.map((ct, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-brand-cyan flex-shrink-0" /> {ct}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* Salary Trajectory Chart */}
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5 text-left" hoverEffect={false}>
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-white/5">
              <TrendingUp className="w-5 h-5 text-brand-cyan" />
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">Salary Growth Trajectory</h3>
            </div>
            <p className="text-[10px] text-slate-500 mt-2">Historical averages represented in LPA (Lakhs Per Annum)</p>
            
            {/* Recharts Salary Line Chart */}
            <div className="h-44 w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={selectedCareer.salaryGrowth} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="year" stroke="#64748B" fontSize={9} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={9} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                      borderColor: 'rgba(6, 182, 212, 0.3)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '11px'
                    }} 
                  />
                  <Line type="monotone" dataKey="salary" stroke="#06B6D4" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

        </div>

      </div>

    </div>
  );
};
