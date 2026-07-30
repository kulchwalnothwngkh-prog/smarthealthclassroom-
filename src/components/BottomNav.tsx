import React from 'react';
import { ActiveTab, Language } from '../types';
import { translations } from '../translations';
import { LayoutDashboard, School, BrainCircuit, Info } from 'lucide-react';

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  currentLang: Language;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  currentLang
}) => {
  const t = translations[currentLang];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-t border-[#bfc7d1]/40 px-3 py-2 flex items-center justify-around shadow-lg">
      
      <button
        onClick={() => onTabChange('dashboard')}
        className={`flex flex-col items-center gap-1 p-1 transition-all ${
          activeTab === 'dashboard' ? 'text-[#005d90] font-bold' : 'text-[#707881]'
        }`}
      >
        <LayoutDashboard className="w-5 h-5" />
        <span className="text-[10px]">{t.dashboard}</span>
      </button>

      <button
        onClick={() => onTabChange('classroom')}
        className={`flex flex-col items-center gap-1 p-1 transition-all ${
          activeTab === 'classroom' ? 'text-[#005d90] font-bold' : 'text-[#707881]'
        }`}
      >
        <School className="w-5 h-5" />
        <span className="text-[10px]">{t.classroom}</span>
      </button>

      <button
        onClick={() => onTabChange('ai')}
        className={`flex flex-col items-center gap-1 p-1 transition-all ${
          activeTab === 'ai' ? 'text-[#005d90] font-bold' : 'text-[#707881]'
        }`}
      >
        <BrainCircuit className="w-5 h-5" />
        <span className="text-[10px]">{t.aiAnalysis}</span>
      </button>

      <button
        onClick={() => onTabChange('about')}
        className={`flex flex-col items-center gap-1 p-1 transition-all ${
          activeTab === 'about' ? 'text-[#005d90] font-bold' : 'text-[#707881]'
        }`}
      >
        <Info className="w-5 h-5" />
        <span className="text-[10px]">{t.about}</span>
      </button>

    </div>
  );
};
