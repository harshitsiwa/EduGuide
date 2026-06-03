import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [activePage, setActivePage] = useState('landing');
  const [theme, setTheme] = useState('dark'); // Stunning dark default, easy to toggle
  
  const [user, setUser] = useState({
    name: 'Guest Student',
    email: '',
    isLoggedIn: false,
    quizFinished: false,
    recommendedStream: null,
    streamScores: { science: 0, commerce: 0, humanities: 0 }
  });

  const [savedRoadmaps, setSavedRoadmaps] = useState([]);
  const [savedColleges, setSavedColleges] = useState([]);
  const [savedExams, setSavedExams] = useState([]);
  const [examTracker, setExamTracker] = useState({});

  // Sync theme with HTML tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Load sample initial tracker items
  useEffect(() => {
    setExamTracker({
      "jee-t1": false,
      "jee-t2": true,
      "jee-t3": false,
      "jee-t4": false,
      "neet-t1": false,
      "neet-t2": false,
      "neet-t3": true,
      "clat-t1": false,
      "clat-t2": false,
      "cat-t1": true
    });
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const loginUser = (email, password) => {
    setUser(prev => ({
      ...prev,
      name: email.split('@')[0].toUpperCase(),
      email: email,
      isLoggedIn: true
    }));
    setActivePage('dashboard');
  };

  const logoutUser = () => {
    setUser({
      name: 'Guest Student',
      email: '',
      isLoggedIn: false,
      quizFinished: false,
      recommendedStream: null,
      streamScores: { science: 0, commerce: 0, humanities: 0 }
    });
    setSavedRoadmaps([]);
    setSavedColleges([]);
    setSavedExams([]);
    setActivePage('landing');
  };

  const toggleSaveRoadmap = (roadmapId) => {
    setSavedRoadmaps(prev => 
      prev.includes(roadmapId) 
        ? prev.filter(id => id !== roadmapId) 
        : [...prev, roadmapId]
    );
  };

  const toggleSaveCollege = (collegeId) => {
    setSavedColleges(prev => 
      prev.includes(collegeId) 
        ? prev.filter(id => id !== collegeId) 
        : [...prev, collegeId]
    );
  };

  const toggleSaveExam = (examId) => {
    setSavedExams(prev => 
      prev.includes(examId) 
        ? prev.filter(id => id !== examId) 
        : [...prev, examId]
    );
  };

  const toggleExamTrackerItem = (taskId) => {
    setExamTracker(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  return (
    <AppContext.Provider value={{
      activePage,
      setActivePage,
      theme,
      setTheme,
      toggleTheme,
      user,
      setUser,
      loginUser,
      logoutUser,
      savedRoadmaps,
      toggleSaveRoadmap,
      savedColleges,
      toggleSaveCollege,
      savedExams,
      toggleSaveExam,
      examTracker,
      toggleExamTrackerItem
    }}>
      {children}
    </AppContext.Provider>
  );
};
