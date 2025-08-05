import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AnalysisForm from './components/AnalysisForm';

function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'analysis'>('landing');

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'landing' ? (
        <LandingPage onStartAnalysis={() => setCurrentView('analysis')} />
      ) : (
        <AnalysisForm onBackToLanding={() => setCurrentView('landing')} />
      )}
    </div>
  );
}

export default App;