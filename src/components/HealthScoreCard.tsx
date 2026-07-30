import React from 'react';
import { Language, SensorData } from '../types';
import { translations } from '../translations';
import { calculateHealthScore, getStatusLevel } from '../lib/utils';
import { Activity, ShieldCheck, HeartPulse } from 'lucide-react';

interface HealthScoreCardProps {
  currentLang: Language;
  sensor: SensorData;
}

export const HealthScoreCard: React.FC<HealthScoreCardProps> = ({
  currentLang,
  sensor
}) => {
  const t = translations[currentLang];
  const score = calculateHealthScore(sensor);
  const status = getStatusLevel(score);

  // Gauge Circle SVG math: radius 80 -> circumference ~502.65
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (circumference * score) / 100;

  const getBadgeStyle = () => {
    switch (status) {
      case 'EXCELLENT':
        return 'bg-[#2c694e] text-white';
      case 'GOOD':
        return 'bg-[#0077b6] text-white';
      case 'FAIR':
        return 'bg-[#ffddb8] text-[#2a1700]';
      case 'POOR':
        return 'bg-[#ba1a1a] text-white';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'EXCELLENT':
        return t.excellent;
      case 'GOOD':
        return t.good;
      case 'FAIR':
        return t.fair;
      case 'POOR':
        return t.poor;
    }
  };

  const getCircleColor = () => {
    switch (status) {
      case 'EXCELLENT':
        return 'text-[#005d90]';
      case 'GOOD':
        return 'text-[#2c694e]';
      case 'FAIR':
        return 'text-[#7d4e00]';
      case 'POOR':
        return 'text-[#ba1a1a]';
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-[#bfc7d1]/50 shadow-sm flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Subtle Icon Accent */}
      <div className="absolute top-3 right-3 text-[#bfc7d1]/30">
        <Activity className="w-12 h-12" />
      </div>

      <h3 className="text-xs font-bold text-[#707881] uppercase tracking-widest mb-6 relative z-10 text-center">
        {t.healthScoreTitle}
      </h3>

      {/* Circular SVG Score Gauge */}
      <div className="relative w-48 h-48 flex items-center justify-center z-10">
        <svg className="w-full h-full -rotate-90">
          {/* Track */}
          <circle
            cx="96"
            cy="96"
            r={radius}
            fill="transparent"
            stroke="#e0e3e5"
            strokeWidth="14"
          />
          {/* Progress stroke */}
          <circle
            cx="96"
            cy="96"
            r={radius}
            fill="transparent"
            className={`${getCircleColor()} transition-all duration-1000 ease-out`}
            stroke="currentColor"
            strokeWidth="14"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl md:text-5xl font-extrabold text-[#005d90] leading-none">
            {score}
          </span>
          <span className="text-[11px] font-semibold text-[#707881] uppercase tracking-wider mt-1">
            {t.maxScore}
          </span>
        </div>

        {/* Ambient Pulse Ring */}
        <div className="absolute inset-0 bg-[#005d90]/5 rounded-full -z-10 animate-ping opacity-25" />
      </div>

      {/* Risk Badge & Insight */}
      <div className="mt-5 text-center w-full relative z-10">
        <div
          className={`inline-flex items-center px-4 py-1 rounded-full text-xs font-bold mb-2 shadow-xs ${getBadgeStyle()}`}
        >
          {getStatusText()}
        </div>

        <p className="text-xs text-[#404850] px-2 font-medium leading-relaxed">
          {score >= 70 ? t.aiInsight : t.aiInsightWarning}
        </p>
      </div>

      {/* Sub-status Cards Grid */}
      <div className="grid grid-cols-2 gap-3 w-full mt-6 relative z-10">
        <div className="bg-[#f2f4f6] p-3 rounded-2xl border border-[#bfc7d1]/30">
          <p className="text-[11px] font-semibold text-[#707881]">{t.airQuality}</p>
          <p className="text-sm font-bold text-[#2c694e] mt-0.5">
            {sensor.pm25 < 25 ? t.aqExcellent : sensor.pm25 < 50 ? t.aqModerate : t.aqUnhealthy}
          </p>
        </div>

        <div className="bg-[#f2f4f6] p-3 rounded-2xl border border-[#bfc7d1]/30">
          <p className="text-[11px] font-semibold text-[#707881]">{t.comfortLevel}</p>
          <p className="text-sm font-bold text-[#005d90] mt-0.5">
            {sensor.temp >= 22 && sensor.temp <= 26 ? t.comfortIdeal : t.comfortUncomfortable}
          </p>
        </div>
      </div>

    </div>
  );
};
