import React, { useState } from 'react';
import { 
  Language, 
  User, 
  AuthMode, 
  ActiveTab, 
  Classroom, 
  SensorData, 
  MetricThresholds 
} from './types';
import { initialClassrooms, initialRecommendations } from './mockData';
import { translations } from './translations';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { HealthScoreCard } from './components/HealthScoreCard';
import { MetricsGrid } from './components/MetricsGrid';
import { DataTrendsChart } from './components/DataTrendsChart';
import { WeeklyHistoryTable } from './components/WeeklyHistoryTable';
import { AiRecommendationsCard } from './components/AiRecommendationsCard';
import { AuthModal } from './components/AuthModal';
import { SensorSimulatorModal } from './components/SensorSimulatorModal';
import { ClassroomView } from './components/ClassroomView';
import { AiAnalysisView } from './components/AiAnalysisView';
import { AboutModal } from './components/AboutModal';
import { BottomNav } from './components/BottomNav';

export function App() {
  const [currentLang, setCurrentLang] = useState<Language>('TH');
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  
  const [classrooms, setClassrooms] = useState<Classroom[]>(initialClassrooms);
  const [selectedClassroomId, setSelectedClassroomId] = useState<string>('room-101');
  const [recommendations, setRecommendations] = useState(initialRecommendations);

  const [isSimulatorOpen, setIsSimulatorOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const selectedClassroom = classrooms.find(c => c.id === selectedClassroomId) || classrooms[0];

  const thresholds: MetricThresholds = {
    pm25High: 24,
    pm25Low: 8,
    co2High: 620,
    co2Low: 410,
    tempHigh: 26.2,
    tempLow: 23.8,
    humHigh: 62,
    humLow: 48,
  };

  const handleUpdateSensor = (updated: Partial<SensorData>) => {
    setClassrooms(prev => prev.map(c => {
      if (c.id === selectedClassroom.id) {
        return {
          ...c,
          currentSensor: {
            ...c.currentSensor,
            ...updated
          }
        };
      }
      return c;
    }));
  };

  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      // Simulate small natural sensor fluctuations
      const pmVariation = (Math.random() * 4 - 2);
      const co2Variation = (Math.random() * 30 - 15);
      
      handleUpdateSensor({
        pm25: Math.max(5, Math.min(60, Number((selectedClassroom.currentSensor.pm25 + pmVariation).toFixed(1)))),
        co2: Math.max(400, Math.min(1200, Math.round(selectedClassroom.currentSensor.co2 + co2Variation))),
        timestamp: new Date().toISOString()
      });
      setIsRefreshing(false);
    }, 600);
  };

  const handleApplyRecommendation = (id: string) => {
    setRecommendations(prev => prev.map(r => {
      if (r.id === id) {
        const nextState = !r.applied;
        if (nextState) {
          // If applying open window recommendation, improve CO2
          if (r.type === 'air') {
            handleUpdateSensor({ co2: Math.max(410, selectedClassroom.currentSensor.co2 - 80) });
          }
        }
        return { ...r, applied: nextState };
      }
      return r;
    }));
  };

  const handleAddClassroom = (name: string, capacity: number) => {
    const newClassroom: Classroom = {
      id: 'room-' + Date.now(),
      nameKey: name,
      nameCustom: name,
      building: 'Building B, Floor 1',
      capacity,
      studentsPresent: Math.floor(capacity * 0.9),
      currentSensor: {
        pm25: 14,
        co2: 480,
        temp: 24.0,
        humidity: 52,
        timestamp: new Date().toISOString()
      },
      history: [
        { id: 'hn1', date: '2024-05-20', score: 90, pm25: 14, co2: 480, status: 'EXCELLENT' }
      ]
    };
    setClassrooms(prev => [...prev, newClassroom]);
    setSelectedClassroomId(newClassroom.id);
  };

  const t = translations[currentLang];

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] font-sans antialiased pb-20 md:pb-12">
      
      {/* Top Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        user={user}
        onOpenAuth={setAuthMode}
        onLogout={() => setUser(null)}
        activeTab={activeTab}
        onTabChange={(tab) => {
          if (tab === 'about') {
            setIsAboutOpen(true);
          } else {
            setActiveTab(tab);
          }
        }}
        onOpenSimulator={() => setIsSimulatorOpen(true)}
        notificationsCount={selectedClassroom.currentSensor.co2 > 800 ? 2 : 1}
      />

      {/* Main Content Area */}
      <main className="pt-20 px-4 md:px-8 max-w-7xl mx-auto">
        
        {/* VIEW 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            
            {/* Hero Header & Realtime Status Alert */}
            <HeroBanner
              currentLang={currentLang}
              sensor={selectedClassroom.currentSensor}
              classroomName={selectedClassroom.nameCustom || selectedClassroom.nameKey}
            />

            {/* Dashboard 2-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column (4 cols) */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Classroom Health Gauge Score */}
                <HealthScoreCard
                  currentLang={currentLang}
                  sensor={selectedClassroom.currentSensor}
                />

                {/* AI Recommendations */}
                <AiRecommendationsCard
                  currentLang={currentLang}
                  recommendations={recommendations}
                  sensor={selectedClassroom.currentSensor}
                  onApplyRecommendation={handleApplyRecommendation}
                />

              </div>

              {/* Right Column (8 cols) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Real-time Metrics Grid */}
                <MetricsGrid
                  currentLang={currentLang}
                  sensor={selectedClassroom.currentSensor}
                  thresholds={thresholds}
                  onRefresh={handleRefreshData}
                  isRefreshing={isRefreshing}
                />

                {/* 24h Data Trends Chart */}
                <DataTrendsChart
                  currentLang={currentLang}
                  currentSensor={selectedClassroom.currentSensor}
                />

                {/* 7-Day History Table */}
                <WeeklyHistoryTable
                  currentLang={currentLang}
                  history={selectedClassroom.history}
                  classroomName={selectedClassroom.nameCustom || selectedClassroom.nameKey}
                />

              </div>

            </div>

          </div>
        )}

        {/* VIEW 2: CLASSROOM SELECTOR & MANAGER */}
        {activeTab === 'classroom' && (
          <ClassroomView
            currentLang={currentLang}
            classrooms={classrooms}
            selectedClassroom={selectedClassroom}
            onSelectClassroom={(cls) => {
              setSelectedClassroomId(cls.id);
              setActiveTab('dashboard');
            }}
            onAddClassroom={handleAddClassroom}
          />
        )}

        {/* VIEW 3: AI DIAGNOSTICS & DEEP ANALYSIS */}
        {activeTab === 'ai' && (
          <AiAnalysisView
            currentLang={currentLang}
            classroom={selectedClassroom}
          />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-[#e0e3e5] bg-white/50 py-8 px-4 text-center text-xs text-[#707881]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDs3Im_piXF1Zw2cgeHmqN91wDao38GfNlvCHoWqqRqwm7-UitKtkTVEQE0n0PgLd5rhcPoQOSPyFfvcjxil02E596JBSTva2Tq5BpYjhr7L50Iovcm_Qq2d03iwjhBMhp2ySFMHa0KYc1ecHlQ37EBgjzPKIglbBY7DMPzXRNUUQlZV0Gqr32n-gl57MAZfSKxlNC1pLUEy4e6Eer2L9J_vmfp30lHKHqvaBqbnuAzGPdKIUTOuDT" 
              alt="Logo" 
              className="w-5 h-5 object-contain" 
              referrerPolicy="no-referrer"
            />
            <span className="font-bold text-[#005d90]">{t.footerTitle}</span>
          </div>

          <p>{t.footerCopyright}</p>

          <div className="flex items-center gap-4 text-[#005d90] font-semibold">
            <button onClick={() => setIsAboutOpen(true)} className="hover:underline">
              {t.projectInfo}
            </button>
            <button onClick={() => setIsAboutOpen(true)} className="hover:underline">
              {t.privacy}
            </button>
            <button onClick={() => setIsAboutOpen(true)} className="hover:underline">
              {t.terms}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Nav Bar */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={(tab) => {
          if (tab === 'about') setIsAboutOpen(true);
          else setActiveTab(tab);
        }}
        currentLang={currentLang}
      />

      {/* Modals */}
      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onLoginSuccess={(loggedInUser) => setUser(loggedInUser)}
        currentLang={currentLang}
      />

      <SensorSimulatorModal
        isOpen={isSimulatorOpen}
        onClose={() => setIsSimulatorOpen(false)}
        currentSensor={selectedClassroom.currentSensor}
        onUpdateSensor={handleUpdateSensor}
        currentLang={currentLang}
      />

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        currentLang={currentLang}
      />

    </div>
  );
}

export default App;
