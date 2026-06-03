import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { AIChatbot } from './components/AIChatbot';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { Dashboard } from './pages/Dashboard';
import { StreamSelection } from './pages/StreamSelection';
import { CareerRoadmap } from './pages/CareerRoadmap';
import { EntranceExams } from './pages/EntranceExams';
import { CollegeCutoffs } from './pages/CollegeCutoffs';

function MainAppContent() {
  const { activePage } = useContext(AppContext);

  // Dynamic Page Renderer mapping active state to components
  const renderActivePage = () => {
    switch (activePage) {
      case 'landing':
        return <LandingPage />;
      case 'auth':
        return <AuthPage />;
      case 'dashboard':
        return <Dashboard />;
      case 'stream-selection':
        return <StreamSelection />;
      case 'career-roadmap':
        return <CareerRoadmap />;
      case 'entrance-exams':
        return <EntranceExams />;
      case 'college-cutoffs':
        return <CollegeCutoffs />;
      default:
        return <LandingPage />;
    }
  };

  const isDashboardLayout = activePage !== 'landing' && activePage !== 'auth';

  return (
    <div className="min-h-screen flex flex-col w-full bg-slate-50 dark:bg-brand-dark transition-colors duration-300">
      
      {isDashboardLayout ? (
        // DASHBOARD GRID SYSTEM LAYOUT (collapsible sidebar + content)
        <div className="flex flex-col lg:flex-row w-full min-h-screen relative">
          
          {/* Collapsible Sidebar */}
          <Navigation />

          {/* Main workspace scrolling panel */}
          <main className="flex-1 w-full flex flex-col min-h-screen overflow-y-auto lg:pl-0 pt-[72px] lg:pt-0">
            {renderActivePage()}
          </main>

        </div>
      ) : (
        // LANDING & AUTH LAYOUT (horizontal top-bar + full-width content)
        <div className="flex flex-col w-full min-h-screen">
          <Navigation />
          <main className="flex-1 w-full">
            {renderActivePage()}
          </main>
        </div>
      )}

      {/* Floating Career AI Assistant */}
      <AIChatbot />

    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
