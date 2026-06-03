import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { 
  LayoutDashboard, 
  Sparkles, 
  Compass, 
  BookOpen, 
  GraduationCap, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  LogOut, 
  ChevronLeft,
  ChevronRight,
  User
} from 'lucide-react';
import { Button } from './ui/Button';

export const Navigation = () => {
  const { 
    activePage, 
    setActivePage, 
    theme, 
    toggleTheme, 
    user, 
    logoutUser 
  } = useContext(AppContext);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dashboardPages = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'stream-selection', label: 'Stream Selection', icon: Sparkles },
    { id: 'career-roadmap', label: 'Career Roadmap', icon: Compass },
    { id: 'entrance-exams', label: 'Entrance Exams', icon: BookOpen },
    { id: 'college-cutoffs', label: 'Colleges & Cutoffs', icon: GraduationCap },
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setIsMobileMenuOpen(false);
  };

  // Determine if we should show Dashboard Sidebar vs. Landing Navbar
  const isDashboardLayout = activePage !== 'landing' && activePage !== 'auth';

  if (!isDashboardLayout) {
    // LANDING NAV BAR (Horizontal sticky top-bar)
    return (
      <nav className="sticky top-0 z-50 w-full px-6 py-4 glassmorphism border-b border-white/10 shadow-lg backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => handleNavClick('landing')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-purple/20">
              <Compass className="w-6 h-6 text-white animate-pulse" />
            </div>
            <span className="font-heading text-2xl font-bold tracking-tight bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan bg-clip-text text-transparent">
              EduGuide<span className="text-brand-cyan text-glow">.ai</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <span 
              onClick={() => handleNavClick('landing')}
              className="cursor-pointer hover:text-brand-purple dark:hover:text-brand-cyan transition-colors"
            >
              Home
            </span>
            <span 
              onClick={() => {
                handleNavClick('landing');
                setTimeout(() => {
                  const featSec = document.getElementById('features');
                  if (featSec) featSec.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="cursor-pointer hover:text-brand-purple dark:hover:text-brand-cyan transition-colors"
            >
              Services
            </span>
            <span 
              onClick={() => {
                handleNavClick('landing');
                setTimeout(() => {
                  const timelineSec = document.getElementById('how-it-works');
                  if (timelineSec) timelineSec.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="cursor-pointer hover:text-brand-purple dark:hover:text-brand-cyan transition-colors"
            >
              Process
            </span>
            <span 
              onClick={() => handleNavClick('entrance-exams')}
              className="cursor-pointer hover:text-brand-purple dark:hover:text-brand-cyan transition-colors"
            >
              Exams Info
            </span>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-3 rounded-xl bg-white/10 dark:bg-brand-slateLight/30 text-brand-slate dark:text-slate-300 border border-white/10 dark:border-brand-slateLight/50 hover:bg-white/20 dark:hover:bg-brand-slateLight/50 hover:scale-105 active:scale-95 transition-all"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {user.isLoggedIn ? (
              <Button onClick={() => handleNavClick('dashboard')} variant="primary" size="sm">
                Dashboard
              </Button>
            ) : (
              <>
                <span 
                  onClick={() => handleNavClick('auth')}
                  className="cursor-pointer text-sm font-semibold hover:text-brand-purple transition-colors mr-2"
                >
                  Log In
                </span>
                <Button onClick={() => handleNavClick('auth')} variant="primary" size="sm">
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-white/10 dark:bg-brand-slateLight/30 text-brand-slate dark:text-slate-300"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-brand-slate dark:text-slate-200"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 px-2 rounded-xl bg-white/95 dark:bg-brand-dark/95 border border-white/20 dark:border-brand-slateLight/20 shadow-2xl flex flex-col gap-4 animate-fade-in">
            <span onClick={() => handleNavClick('landing')} className="p-2 rounded-lg hover:bg-brand-indigo/10 hover:text-brand-indigo">Home</span>
            <span onClick={() => {
              handleNavClick('landing');
              setIsMobileMenuOpen(false);
              setTimeout(() => {
                const featSec = document.getElementById('features');
                if (featSec) featSec.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }} className="p-2 rounded-lg hover:bg-brand-indigo/10 hover:text-brand-indigo">Services</span>
            <span onClick={() => {
              handleNavClick('landing');
              setIsMobileMenuOpen(false);
              setTimeout(() => {
                const timelineSec = document.getElementById('how-it-works');
                if (timelineSec) timelineSec.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }} className="p-2 rounded-lg hover:bg-brand-indigo/10 hover:text-brand-indigo">Process</span>
            <span onClick={() => handleNavClick('entrance-exams')} className="p-2 rounded-lg hover:bg-brand-indigo/10 hover:text-brand-indigo">Exams Info</span>
            <hr className="border-white/10 dark:border-brand-slateLight/30" />
            {user.isLoggedIn ? (
              <Button onClick={() => handleNavClick('dashboard')} variant="primary" size="sm" className="w-full">
                Dashboard
              </Button>
            ) : (
              <div className="flex flex-col gap-2">
                <Button onClick={() => handleNavClick('auth')} variant="secondary" size="sm" className="w-full">
                  Log In
                </Button>
                <Button onClick={() => handleNavClick('auth')} variant="primary" size="sm" className="w-full">
                  Get Started
                </Button>
              </div>
            )}
          </div>
        )}
      </nav>
    );
  }

  // DASHBOARD SIDEBAR (Vertical sliding/collapsing sidebar)
  return (
    <>
      {/* Mobile top navigation for Dashboard */}
      <div className="lg:hidden w-full flex items-center justify-between px-6 py-4 glassmorphism border-b border-white/10 z-40 fixed top-0 left-0">
        <div className="flex items-center gap-2" onClick={() => handleNavClick('landing')}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center shadow-lg">
            <Compass className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading text-lg font-bold tracking-tight bg-gradient-to-r from-brand-indigo to-brand-cyan bg-clip-text text-transparent">
            EduGuide
          </span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-lg bg-white/10 dark:bg-brand-slateLight/30 text-brand-slate dark:text-slate-200"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Dashboard Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Black backdrop blur */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          {/* Sidebar Drawer */}
          <div className="relative w-72 h-full flex flex-col bg-white dark:bg-brand-dark p-6 border-r border-white/10 z-10 animate-slide-in">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <Compass className="w-6 h-6 text-brand-purple" />
                <span className="font-heading text-xl font-bold tracking-tight text-brand-indigo dark:text-brand-cyan">EduGuide</span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-white/10 dark:bg-brand-slateLight/30 text-brand-slate dark:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Nav links */}
            <div className="flex-1 flex flex-col gap-2">
              {dashboardPages.map((page) => {
                const Icon = page.icon;
                const isActive = activePage === page.id;
                return (
                  <button
                    key={page.id}
                    onClick={() => handleNavClick(page.id)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive 
                        ? 'bg-gradient-to-r from-brand-indigo/15 to-brand-cyan/15 text-brand-indigo dark:text-brand-cyan border-l-4 border-brand-indigo dark:border-brand-cyan' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-brand-slateLight/30'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {page.label}
                  </button>
                );
              })}
            </div>

            {/* Bottom Actions inside drawer */}
            <div className="border-t border-white/10 pt-4 flex flex-col gap-4">
              <div className="flex items-center gap-3 px-3 py-2 bg-slate-100 dark:bg-white/5 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-brand-purple flex items-center justify-center text-white text-xs font-bold shadow">
                  {user.name[0]}
                </div>
                <div className="truncate">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{user.name}</p>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{user.email || 'student@eduguide.ai'}</p>
                </div>
              </div>
              <button
                onClick={toggleTheme}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-brand-slateLight/30"
              >
                {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5" />}
                Theme: {theme === 'dark' ? 'Light' : 'Dark'}
              </button>
              <button
                onClick={logoutUser}
                className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-5 h-5" />
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP SIDEBAR */}
      <aside 
        className={`hidden lg:flex flex-col h-screen sticky top-0 bg-white/60 dark:bg-brand-dark/50 border-r border-white/10 z-40 transition-all duration-300 backdrop-blur-xl shadow-2xl relative ${
          isSidebarCollapsed ? 'w-20' : 'w-72'
        }`}
      >
        {/* Toggle Collapse Button */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white dark:bg-brand-slateLight border border-white/15 dark:border-brand-slateLight/50 flex items-center justify-center shadow-lg text-slate-600 dark:text-slate-300 hover:bg-brand-indigo/5 dark:hover:bg-brand-cyan/5 active:scale-90 transition-all z-50"
        >
          {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>

        {/* Logo Section */}
        <div className={`p-6 flex items-center gap-3 border-b border-white/5 ${isSidebarCollapsed ? 'justify-center' : ''}`}>
          <div 
            onClick={() => handleNavClick('landing')}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-indigo via-brand-purple to-brand-cyan flex items-center justify-center shadow-lg shadow-brand-purple/20 cursor-pointer hover:scale-105 active:scale-95 transition-all flex-shrink-0"
          >
            <Compass className="w-5 h-5 text-white animate-spin-slow" />
          </div>
          {!isSidebarCollapsed && (
            <span 
              onClick={() => handleNavClick('landing')}
              className="font-heading text-xl font-bold tracking-tight bg-gradient-to-r from-brand-indigo via-brand-purple to-brand-cyan bg-clip-text text-transparent cursor-pointer"
            >
              EduGuide<span className="text-brand-cyan text-glow">.ai</span>
            </span>
          )}
        </div>

        {/* User Profile Mini Panel */}
        <div className={`p-4 border-b border-white/5 ${isSidebarCollapsed ? 'flex justify-center' : ''}`}>
          <div className={`flex items-center gap-3 p-2.5 rounded-2xl bg-white/10 dark:bg-white/5 border border-white/5 ${isSidebarCollapsed ? 'w-11 h-11 justify-center' : 'w-full'}`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-purple to-brand-cyan flex items-center justify-center text-white text-xs font-bold shadow-md flex-shrink-0">
              {user.isLoggedIn ? user.name[0] : <User className="w-4 h-4" />}
            </div>
            {!isSidebarCollapsed && (
              <div className="truncate flex-1">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">{user.name}</p>
                <p className="text-[9px] text-slate-400 dark:text-slate-500 truncate">{user.email || 'student@eduguide.ai'}</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Nav Links */}
        <nav className="flex-1 px-4 py-6 flex flex-col gap-2 overflow-y-auto">
          {dashboardPages.map((page) => {
            const Icon = page.icon;
            const isActive = activePage === page.id;
            return (
              <button
                key={page.id}
                onClick={() => handleNavClick(page.id)}
                className={`flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-sm font-semibold transition-all group relative ${
                  isActive 
                    ? 'bg-gradient-to-r from-brand-indigo/15 to-brand-cyan/15 text-brand-indigo dark:text-brand-cyan border-l-4 border-brand-indigo dark:border-brand-cyan shadow-sm shadow-brand-glow' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-brand-slateLight/20 hover:-translate-x-0.5'
                } ${isSidebarCollapsed ? 'justify-center' : ''}`}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-brand-indigo dark:text-brand-cyan' : 'text-slate-400 group-hover:text-brand-indigo dark:group-hover:text-brand-cyan'}`} />
                {!isSidebarCollapsed && <span>{page.label}</span>}
                
                {/* Tooltip on collapse */}
                {isSidebarCollapsed && (
                  <span className="absolute left-20 bg-brand-dark/90 text-white text-xs font-semibold px-3 py-2 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl z-50 border border-white/10">
                    {page.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Panel */}
        <div className={`p-4 border-t border-white/5 flex flex-col gap-2 ${isSidebarCollapsed ? 'items-center' : ''}`}>
          <button
            onClick={toggleTheme}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-brand-slateLight/20 transition-all ${isSidebarCollapsed ? 'justify-center' : ''}`}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-yellow-400 flex-shrink-0" /> : <Moon className="w-5 h-5 flex-shrink-0" />}
            {!isSidebarCollapsed && <span>Mode: {theme === 'dark' ? 'Light' : 'Dark'}</span>}
          </button>
          
          <button
            onClick={logoutUser}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-500/10 transition-all ${isSidebarCollapsed ? 'justify-center' : ''}`}
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {!isSidebarCollapsed && <span>Log Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
};
