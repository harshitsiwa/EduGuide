import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { GlassCard } from '../components/ui/GlassCard';
import { Button } from '../components/ui/Button';
import { 
  GraduationCap, 
  Search, 
  Filter, 
  TrendingUp, 
  Award, 
  Info, 
  CheckCircle,
  HelpCircle,
  BarChart,
  DollarSign,
  MapPin,
  Bookmark
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { collegesData } from '../data/collegesData';

export const CollegeCutoffs = () => {
  const { savedColleges, toggleSaveCollege } = useContext(AppContext);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('General');
  const [selectedBranch, setSelectedBranch] = useState('Computer Science');
  const [mockRank, setMockRank] = useState('150'); // Mock rank input
  
  const [comparedCollegeIds, setComparedCollegeIds] = useState([]);

  // States
  const states = ['All', 'Maharashtra', 'Delhi', 'Rajasthan'];
  const categories = ['General', 'OBC', 'SC/ST'];
  const branches = ['Computer Science', 'Electrical Engineering', 'Mechanical Engineering'];

  // Filter Logic
  const filteredColleges = collegesData.filter(col => {
    const matchesSearch = col.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          col.feeStructure.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesState = selectedState === 'All' || col.state === selectedState;
    return matchesSearch && matchesState;
  });

  // Compile Recharts Trend Line chart data for the FIRST filtered college
  const activeCollege = filteredColleges[0] || collegesData[0];
  const activeCutoffs = activeCollege.cutoffs[selectedBranch]?.[selectedCategory] || [100, 100, 100, 100, 100];
  
  const lineChartData = [
    { year: '2021', Rank: activeCutoffs[0] },
    { year: '2022', Rank: activeCutoffs[1] },
    { year: '2023', Rank: activeCutoffs[2] },
    { year: '2024', Rank: activeCutoffs[3] },
    { year: '2025 (Last)', Rank: activeCutoffs[4] }
  ];

  // Calculate dynamic admission probability based on the user's Mock Rank input
  const calculateProbability = (collegeObj) => {
    const rankNum = parseInt(mockRank);
    if (isNaN(rankNum) || rankNum <= 0) return 0;
    
    const closingRankLastYear = collegeObj.cutoffs[selectedBranch]?.[selectedCategory]?.[4] || 100;
    
    // Simple mathematical logic:
    // If entered rank is less than closing rank, probability is high
    if (rankNum <= closingRankLastYear * 0.8) return 98;
    if (rankNum <= closingRankLastYear) return 85;
    if (rankNum <= closingRankLastYear * 1.2) return 50;
    if (rankNum <= closingRankLastYear * 1.5) return 20;
    return 2;
  };

  const handleToggleCompare = (collegeId) => {
    setComparedCollegeIds(prev => 
      prev.includes(collegeId) 
        ? prev.filter(id => id !== collegeId)
        : prev.length < 3 ? [...prev, collegeId] : prev
    );
  };

  return (
    <div className="w-full flex flex-col gap-8 text-left p-6 lg:p-10 bg-slate-50 dark:bg-brand-dark/40 min-h-screen">
      
      {/* Header and Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/5">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            Colleges & Cutoff Analytics <GraduationCap className="w-7 h-7 text-brand-cyan text-glow animate-pulse" />
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Slide cutoff bounds, inspect previous closing trends, calculate custom probability indexes, and compile side-by-side matrices.
          </p>
        </div>

        {/* Search */}
        <div className="relative max-w-sm w-full">
          <input
            type="text"
            placeholder="Search campuses, fees..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-brand-slateLight text-sm focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple dark:text-slate-200"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Analytics Dashboard Layout grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Advanced Filters + Trend Graphs (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          
          {/* Filtering Hub widgets */}
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5" hoverEffect={false}>
            <div className="flex items-center gap-2 pb-4 border-b border-slate-100 dark:border-white/5">
              <Filter className="w-5 h-5 text-brand-purple" />
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">Cutoff Search Settings</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
              
              {/* Branch */}
              <div className="flex flex-col gap-1.5">
                <span className="font-bold">Target Stream Branch</span>
                <select
                  value={selectedBranch}
                  onChange={(e) => setSelectedBranch(e.target.value)}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-brand-slateLight text-xs focus:outline-none text-slate-800 dark:text-slate-200"
                >
                  {branches.map((b, i) => (
                    <option key={i} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Category */}
              <div className="flex flex-col gap-1.5">
                <span className="font-bold">Reservation Category</span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-brand-slateLight text-xs focus:outline-none text-slate-800 dark:text-slate-200"
                >
                  {categories.map((c, i) => (
                    <option key={i} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* State */}
              <div className="flex flex-col gap-1.5">
                <span className="font-bold">Campus Location State</span>
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-brand-slateLight text-xs focus:outline-none text-slate-800 dark:text-slate-200"
                >
                  {states.map((s, i) => (
                    <option key={i} value={s}>{s === 'All' ? 'All States' : s}</option>
                  ))}
                </select>
              </div>

            </div>
          </GlassCard>

          {/* Trend Line-Area Graph Card */}
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5" hoverEffect={false}>
            <div className="flex items-center justify-between pb-6">
              <div>
                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">Closing Cutoff Rank Variations (5 Years)</h3>
                <p className="text-xs text-slate-500">Evaluating: {activeCollege.name} ({selectedBranch} • {selectedCategory})</p>
              </div>
              <div className="px-3 py-1 rounded bg-brand-cyan/15 border border-brand-cyan/20 text-xs font-semibold text-brand-cyan">
                {selectedCategory} Category
              </div>
            </div>

            {/* Recharts Area/Line chart */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineChartData} margin={{ top: 10, right: 15, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="year" stroke="#64748B" fontSize={11} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={11} tickLine={false} reversed={true} /> {/* Ranks are better when lower (reversed) */}
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                      borderColor: 'rgba(6, 182, 212, 0.3)',
                      borderRadius: '12px',
                      color: '#fff',
                      fontSize: '12px'
                    }} 
                  />
                  <Line type="monotone" dataKey="Rank" stroke="#06B6D4" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          {/* College Comparison Table */}
          {comparedCollegeIds.length > 0 && (
            <GlassCard className="p-6 border border-brand-indigo/35 shadow-2xl relative z-10" hoverEffect={false}>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/5">
                <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">Side-by-Side Campuses Matrix</h3>
                <button 
                  onClick={() => setComparedCollegeIds([])}
                  className="text-xs font-bold text-red-500 hover:underline"
                >
                  Clear Matrix
                </button>
              </div>

              {/* Table */}
              <div className="overflow-x-auto mt-4 text-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase text-[10px]">
                      <th className="pb-3">Metrics / Criteria</th>
                      {comparedCollegeIds.map((cId) => {
                        const col = collegesData.find(x => x.id === cId);
                        return <th key={cId} className="pb-3 px-3">{col.name.split(' (')[0]}</th>;
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                    <tr>
                      <td className="py-3 font-bold text-slate-900 dark:text-white">NIRF National Rank</td>
                      {comparedCollegeIds.map((cId) => {
                        const col = collegesData.find(x => x.id === cId);
                        return <td key={cId} className="py-3 px-3">#{col.rank}</td>;
                      })}
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-slate-900 dark:text-white">Campus Fee summary</td>
                      {comparedCollegeIds.map((cId) => {
                        const col = collegesData.find(x => x.id === cId);
                        return <td key={cId} className="py-3 px-3">{col.feeStructure}</td>;
                      })}
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-slate-900 dark:text-white">Placement Average</td>
                      {comparedCollegeIds.map((cId) => {
                        const col = collegesData.find(x => x.id === cId);
                        return <td key={cId} className="py-3 px-3 text-green-500">{col.placements}</td>;
                      })}
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-slate-900 dark:text-white">Highest Package</td>
                      {comparedCollegeIds.map((cId) => {
                        const col = collegesData.find(x => x.id === cId);
                        return <td key={cId} className="py-3 px-3 text-brand-cyan">{col.highestPackage}</td>;
                      })}
                    </tr>
                    <tr>
                      <td className="py-3 font-bold text-slate-900 dark:text-white">Admission Probability</td>
                      {comparedCollegeIds.map((cId) => {
                        const col = collegesData.find(x => x.id === cId);
                        const prob = calculateProbability(col);
                        return (
                          <td key={cId} className="py-3 px-3">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                              prob >= 75 ? 'bg-green-500/10 text-green-500' : prob >= 40 ? 'bg-yellow-500/10 text-yellow-500' : 'bg-red-500/10 text-red-500'
                            }`}>
                              {prob}% Chance
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </GlassCard>
          )}

        </div>

        {/* RIGHT COLUMN: Admission Probability Calculator + Campus list (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          
          {/* Admission Probability Calculator */}
          <GlassCard className="p-6 bg-gradient-to-tr from-brand-indigo/15 via-brand-purple/10 to-brand-cyan/5 border border-brand-indigo/35 shadow-2xl text-left" hoverEffect={false}>
            <div className="flex items-center gap-1.5">
              <Award className="w-5 h-5 text-brand-purple animate-bounce" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-brand-purple">Admission Odds Gauge</span>
            </div>
            
            <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white mt-2">
              Predictive Seat Calculator
            </h3>
            
            <div className="flex flex-col gap-3 mt-4 text-xs font-semibold">
              <div className="flex flex-col gap-1.5">
                <span className="text-slate-500">Enter mock JEE rank / Score:</span>
                <input
                  type="number"
                  placeholder="e.g. 120"
                  value={mockRank}
                  onChange={(e) => setMockRank(e.target.value)}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-brand-dark focus:outline-none dark:text-white"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-white/40 dark:bg-white/5 border border-white/20 mt-2">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Estimated Probability</p>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{calculateProbability(activeCollege)}%</p>
                <p className="text-[9px] text-slate-500 leading-normal mt-1">Based on previous 2025 closing boundaries ({activeCollege.cutoffs[selectedBranch]?.[selectedCategory]?.[4]} closing rank).</p>
              </div>
            </div>
          </GlassCard>

          {/* campus listing */}
          <GlassCard className="p-6 border border-slate-100 dark:border-white/5 text-left" hoverEffect={false}>
            <div className="pb-4 border-b border-slate-100 dark:border-white/5">
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white">Campus Catalogs ({filteredColleges.length})</h3>
            </div>
            
            <div className="flex flex-col gap-4 mt-4 text-xs">
              {filteredColleges.map((col) => {
                const isCompared = comparedCollegeIds.includes(col.id);
                return (
                  <div key={col.id} className="p-3 rounded-xl bg-slate-100/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 flex flex-col gap-3 text-left">
                    <div className="flex justify-between items-start gap-2">
                      <div className="truncate flex-1">
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 truncate">{col.name}</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">{col.state} • NIRF Rank #{col.rank}</p>
                      </div>
                      <button
                        onClick={() => toggleSaveCollege(col.id)}
                        className="p-1 rounded hover:bg-slate-200 dark:hover:bg-brand-slateLight/50 text-slate-400 hover:text-brand-purple transition-all"
                      >
                        <Bookmark className={`w-4 h-4 ${savedColleges.includes(col.id) ? 'fill-brand-purple text-brand-purple' : ''}`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-bold border-t border-slate-200 dark:border-slate-800 pt-2.5">
                      <span className="text-green-500">{col.placements} Avg</span>
                      
                      <button
                        onClick={() => handleToggleCompare(col.id)}
                        className={`px-2.5 py-1 rounded-lg border font-extrabold transition-all active:scale-95 ${
                          isCompared
                            ? 'bg-brand-purple text-white border-brand-purple'
                            : 'border-brand-purple/20 text-brand-purple bg-brand-purple/5 hover:bg-brand-purple/10'
                        }`}
                      >
                        {isCompared ? 'Matrix Added' : '+ Compare'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>

        </div>

      </div>

    </div>
  );
};
