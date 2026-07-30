import React from 'react';
import { Language, SensorData } from '../types';
import { translations } from '../translations';
import { CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { calculateHealthScore } from '../lib/utils';

interface HeroBannerProps {
  currentLang: Language;
  sensor: SensorData;
  classroomName: string;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  currentLang,
  sensor,
  classroomName
}) => {
  const t = translations[currentLang];
  const score = calculateHealthScore(sensor);
  const isNormal = score >= 70;

  return (
    <header className="mb-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#cde5ff] text-[#001d32] text-xs font-bold mb-2">
            {classroomName}
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#191c1e] tracking-tight">
            {t.heroTitle}
          </h1>
          <p className="text-sm md:text-base text-[#404850] mt-1">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Realtime Status Banner */}
        <div
          className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl border-l-4 transition-all duration-300 shadow-xs shrink-0 ${
            isNormal
              ? 'bg-[#aeeecb]/20 border-[#2c694e]'
              : 'bg-[#ffdad6]/30 border-[#ba1a1a]'
          }`}
        >
          {isNormal ? (
            <CheckCircle2 className="w-6 h-6 text-[#2c694e] shrink-0" />
          ) : (
            <AlertTriangle className="w-6 h-6 text-[#ba1a1a] shrink-0 animate-bounce" />
          )}

          <div className="flex flex-col">
            <span
              className={`text-sm font-bold ${
                isNormal ? 'text-[#0e5138]' : 'text-[#93000a]'
              }`}
            >
              {isNormal ? t.statusNormal : t.statusWarning}
            </span>
            <span className="text-xs text-[#404850] flex items-center gap-1 mt-0.5">
              <Clock className="w-3 h-3 text-[#707881]" />
              {t.lastUpdated}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
