import React, { useState } from 'react';
import { Language, User, AuthMode, ActiveTab } from '../types';
import { translations } from '../translations';
import { 
  Bell, 
  User as UserIcon, 
  Globe, 
  LogIn, 
  UserPlus, 
  LogOut, 
  Sliders, 
  CheckCircle2, 
  AlertTriangle,
  X,
  ChevronDown
} from 'lucide-react';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  user: User | null;
  onOpenAuth: (mode: AuthMode) => void;
  onLogout: () => void;
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  onOpenSimulator: () => void;
  notificationsCount: number;
}

const languages: { code: Language; label: string; flag: string }[] = [
  { code: 'TH', label: 'ไทย (TH)', flag: '🇹🇭' },
  { code: 'EN', label: 'English (EN)', flag: '🇺🇸' },
  { code: 'KO', label: '한국어 (KO)', flag: '🇰🇷' },
  { code: 'ZH', label: '中文 (ZH)', flag: '🇨🇳' },
  { code: 'JA', label: '日本語 (JA)', flag: '🇯🇵' },
];

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  user,
  onOpenAuth,
  onLogout,
  activeTab,
  onTabChange,
  onOpenSimulator,
  notificationsCount
}) => {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const t = translations[currentLang];

  const handleSelectLang = (code: Language) => {
    onLanguageChange(code);
    setLangDropdownOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f7f9fb]/85 backdrop-blur-md border-b border-[#bfc7d1]/30 h-16 flex items-center justify-between px-4 md:px-8 shadow-sm">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange('dashboard')}>
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDs3Im_piXF1Zw2cgeHmqN91wDao38GfNlvCHoWqqRqwm7-UitKtkTVEQE0n0PgLd5rhcPoQOSPyFfvcjxil02E596JBSTva2Tq5BpYjhr7L50Iovcm_Qq2d03iwjhBMhp2ySFMHa0KYc1ecHlQ37EBgjzPKIglbBY7DMPzXRNUUQlZV0Gqr32n-gl57MAZfSKxlNC1pLUEy4e6Eer2L9J_vmfp30lHKHqvaBqbnuAzGPdKIUTOuDT" 
            alt="Smart Health Classroom Logo" 
            className="w-9 h-9 object-contain rounded-md shadow-xs" 
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-bold text-[#005d90] leading-tight">
              {t.appName}
            </span>
            <span className="text-xs text-[#707881] hidden sm:block">
              {t.appSubName}
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <button
            onClick={() => onTabChange('dashboard')}
            className={`text-sm font-semibold transition-all pb-1 ${
              activeTab === 'dashboard'
                ? 'text-[#005d90] border-b-2 border-[#005d90]'
                : 'text-[#404850] hover:text-[#005d90]'
            }`}
          >
            {t.dashboard}
          </button>
          <button
            onClick={() => onTabChange('classroom')}
            className={`text-sm font-semibold transition-all pb-1 ${
              activeTab === 'classroom'
                ? 'text-[#005d90] border-b-2 border-[#005d90]'
                : 'text-[#404850] hover:text-[#005d90]'
            }`}
          >
            {t.classroom}
          </button>
          <button
            onClick={() => onTabChange('ai')}
            className={`text-sm font-semibold transition-all pb-1 ${
              activeTab === 'ai'
                ? 'text-[#005d90] border-b-2 border-[#005d90]'
                : 'text-[#404850] hover:text-[#005d90]'
            }`}
          >
            {t.aiAnalysis}
          </button>
          <button
            onClick={() => onTabChange('about')}
            className={`text-sm font-semibold transition-all pb-1 ${
              activeTab === 'about'
                ? 'text-[#005d90] border-b-2 border-[#005d90]'
                : 'text-[#404850] hover:text-[#005d90]'
            }`}
          >
            {t.about}
          </button>
        </nav>

        {/* Right Controls: Simulator, Language, Login/Register / User */}
        <div className="flex items-center gap-2 md:gap-3 relative">
          
          {/* Sensor Simulator Button */}
          <button
            onClick={onOpenSimulator}
            title={t.simulatorTitle}
            className="p-2 rounded-full text-[#404850] hover:bg-[#eceef0] hover:text-[#005d90] transition-colors flex items-center gap-1.5 text-xs font-medium border border-[#bfc7d1]/50"
          >
            <Sliders className="w-4 h-4 text-[#005d90]" />
            <span className="hidden lg:inline">{t.simulatorTitle}</span>
          </button>

          {/* Language Selector Dropdown (5 Languages: TH, EN, KO, ZH, JA) */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#bfc7d1] hover:bg-[#eceef0] transition-colors text-xs font-semibold text-[#404850]"
            >
              <Globe className="w-4 h-4 text-[#005d90]" />
              <span>{currentLang}</span>
              <ChevronDown className="w-3 h-3 text-[#707881]" />
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-[#bfc7d1]/40 py-2 z-50 animate-in fade-in zoom-in duration-150">
                <div className="px-3 py-1 text-[11px] font-semibold text-[#707881] uppercase tracking-wider border-b border-[#e0e3e5] mb-1">
                  Language / ภาษา
                </div>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleSelectLang(lang.code)}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-[#f2f4f6] transition-colors ${
                      currentLang === lang.code ? 'font-bold text-[#005d90] bg-[#f3f7ff]' : 'text-[#191c1e]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{lang.flag}</span>
                      <span>{lang.label}</span>
                    </span>
                    {currentLang === lang.code && <span className="w-2 h-2 rounded-full bg-[#005d90]"></span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications Icon with popover */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="p-2 rounded-full text-[#404850] hover:bg-[#eceef0] transition-colors relative"
            >
              <Bell className="w-5 h-5" />
              {notificationsCount > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#ba1a1a] rounded-full border-2 border-white animate-pulse"></span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-[#bfc7d1]/40 p-4 z-50 animate-in fade-in zoom-in duration-150">
                <div className="flex items-center justify-between pb-2 border-b border-[#e0e3e5]">
                  <h4 className="text-sm font-bold text-[#191c1e]">{t.notifications}</h4>
                  <button onClick={() => setNotifOpen(false)} className="p-1 hover:bg-[#f2f4f6] rounded-full">
                    <X className="w-4 h-4 text-[#707881]" />
                  </button>
                </div>
                <div className="py-3 space-y-2 max-h-60 overflow-y-auto">
                  <div className="p-2.5 bg-[#aeeecb]/20 border-l-4 border-[#2c694e] rounded-r-lg text-xs">
                    <p className="font-semibold text-[#0e5138]">{t.statusNormal}</p>
                    <p className="text-[#404850] mt-0.5">{t.aiInsight}</p>
                  </div>
                  <div className="p-2.5 bg-[#ffddb8]/30 border-l-4 border-[#7d4e00] rounded-r-lg text-xs">
                    <p className="font-semibold text-[#653e00]">AI Recommendation</p>
                    <p className="text-[#404850] mt-0.5">{t.rec1Title}: {t.rec1Desc}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Login & Register Buttons OR User Profile */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1 pl-2.5 pr-2 rounded-full bg-[#f2f4f6] hover:bg-[#e6e8ea] border border-[#bfc7d1]/50 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-[#005d90] text-white flex items-center justify-center font-bold text-xs">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-semibold text-[#191c1e] hidden sm:inline max-w-[100px] truncate">
                  {user.name}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#707881]" />
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-[#bfc7d1]/40 p-2 z-50">
                  <div className="px-3 py-2 border-b border-[#e0e3e5]">
                    <p className="text-xs font-bold text-[#191c1e]">{user.name}</p>
                    <p className="text-[11px] text-[#707881]">{user.email}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[#cde5ff] text-[#001d32] text-[10px] font-bold capitalize">
                      {user.role}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setProfileDropdownOpen(false);
                    }}
                    className="w-full mt-1 text-left px-3 py-2 text-xs text-[#ba1a1a] hover:bg-[#ffdad6]/40 rounded-xl flex items-center gap-2 font-semibold transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t.logout}</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onOpenAuth('login')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#005d90] text-white text-xs font-semibold hover:bg-[#004b74] active:scale-95 transition-all shadow-xs"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{t.login}</span>
              </button>

              <button
                onClick={() => onOpenAuth('register')}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#005d90] text-[#005d90] text-xs font-semibold hover:bg-[#f3f7ff] active:scale-95 transition-all"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{t.register}</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </header>
  );
};
