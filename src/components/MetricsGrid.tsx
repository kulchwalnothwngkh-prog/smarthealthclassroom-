import React from 'react';
import { Language, SensorData, MetricThresholds } from '../types';
import { translations } from '../translations';
import { Wind, Thermometer, Droplets, RefreshCw, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface MetricsGridProps {
  currentLang: Language;
  sensor: SensorData;
  thresholds: MetricThresholds;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({
  currentLang,
  sensor,
  thresholds,
  onRefresh,
  isRefreshing
}) => {
  const t = translations[currentLang];

  // Calculate percentages for visual progress bars
  const pm25Pct = Math.min(100, Math.max(5, (sensor.pm25 / 75) * 100));
  const co2Pct = Math.min(100, Math.max(10, (sensor.co2 / 1500) * 100));
  const tempPct = Math.min(100, Math.max(10, (sensor.temp / 40) * 100));
  const humPct = Math.min(100, Math.max(10, sensor.humidity));

  return (
    <div className="space-y-4">
      {/* Header & Refresh Button */}
      <div className="flex justify-between items-center flex-wrap gap-2">
        <h2 className="text-xl font-bold text-[#191c1e] flex items-center gap-2">
          <span>{t.realtimeMetrics}</span>
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2c694e] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2c694e]"></span>
          </span>
        </h2>

        <button
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 bg-[#005d90] text-white px-4 py-2.5 rounded-full text-xs font-bold shadow-xs hover:bg-[#004b74] active:scale-95 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span>{t.refreshData}</span>
        </button>
      </div>

      {/* 2x2 Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        
        {/* PM 2.5 Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-[#bfc7d1]/40 border-b-4 border-b-[#2c694e] shadow-xs hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#aeeecb]/30 flex items-center justify-center text-[#2c694e]">
              <Wind className="w-5 h-5" />
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                sensor.pm25 < 25
                  ? 'bg-[#aeeecb] text-[#0e5138]'
                  : sensor.pm25 < 50
                  ? 'bg-[#ffddb8] text-[#653e00]'
                  : 'bg-[#ffdad6] text-[#93000a]'
              }`}
            >
              {sensor.pm25 < 25 ? t.safe : sensor.pm25 < 50 ? t.normal : t.high}
            </span>
          </div>

          <p className="text-xs font-semibold text-[#707881]">{t.pm25}</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-extrabold text-[#191c1e]">
              {sensor.pm25.toFixed(0)}
            </span>
            <span className="text-xs text-[#707881]">{t.unitUg}</span>
          </div>

          {/* Visual Bar */}
          <div className="w-full bg-[#e6e8ea] h-2 rounded-full overflow-hidden mt-3">
            <div
              className="bg-[#2c694e] h-full rounded-full transition-all duration-500"
              style={{ width: `${pm25Pct}%` }}
            />
          </div>

          <div className="mt-3 pt-2 border-t border-[#bfc7d1]/20 flex justify-between text-[11px] text-[#707881]">
            <span className="flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3 text-[#ba1a1a]" /> {t.high}: {thresholds.pm25High}
            </span>
            <span className="flex items-center gap-0.5">
              <ArrowDownRight className="w-3 h-3 text-[#2c694e]" /> {t.low}: {thresholds.pm25Low}
            </span>
          </div>
        </div>

        {/* CO2 Concentration Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-[#bfc7d1]/40 border-b-4 border-b-[#005d90] shadow-xs hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#cde5ff]/40 flex items-center justify-center text-[#005d90] font-bold text-xs">
              CO₂
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                sensor.co2 < 800
                  ? 'bg-[#cde5ff] text-[#001d32]'
                  : sensor.co2 < 1200
                  ? 'bg-[#ffddb8] text-[#653e00]'
                  : 'bg-[#ffdad6] text-[#93000a]'
              }`}
            >
              {sensor.co2 < 800 ? t.optimal : sensor.co2 < 1200 ? t.normal : t.high}
            </span>
          </div>

          <p className="text-xs font-semibold text-[#707881]">{t.co2}</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-extrabold text-[#191c1e]">
              {sensor.co2.toFixed(0)}
            </span>
            <span className="text-xs text-[#707881]">{t.unitPpm}</span>
          </div>

          {/* Visual Bar */}
          <div className="w-full bg-[#e6e8ea] h-2 rounded-full overflow-hidden mt-3">
            <div
              className="bg-[#005d90] h-full rounded-full transition-all duration-500"
              style={{ width: `${co2Pct}%` }}
            />
          </div>

          <div className="mt-3 pt-2 border-t border-[#bfc7d1]/20 flex justify-between text-[11px] text-[#707881]">
            <span className="flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3 text-[#ba1a1a]" /> {t.high}: {thresholds.co2High}
            </span>
            <span className="flex items-center gap-0.5">
              <ArrowDownRight className="w-3 h-3 text-[#2c694e]" /> {t.low}: {thresholds.co2Low}
            </span>
          </div>
        </div>

        {/* Temperature Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-[#bfc7d1]/40 border-b-4 border-b-[#7d4e00] shadow-xs hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#ffddb8]/40 flex items-center justify-center text-[#7d4e00]">
              <Thermometer className="w-5 h-5" />
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold ${
                sensor.temp >= 22 && sensor.temp <= 26
                  ? 'bg-[#ffddb8] text-[#2a1700]'
                  : 'bg-[#e0e3e5] text-[#404850]'
              }`}
            >
              {sensor.temp >= 22 && sensor.temp <= 26 ? t.normal : t.high}
            </span>
          </div>

          <p className="text-xs font-semibold text-[#707881]">{t.temperature}</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-extrabold text-[#191c1e]">
              {sensor.temp.toFixed(1)}
            </span>
            <span className="text-xs text-[#707881]">{t.unitC}</span>
          </div>

          {/* Visual Bar */}
          <div className="w-full bg-[#e6e8ea] h-2 rounded-full overflow-hidden mt-3">
            <div
              className="bg-[#7d4e00] h-full rounded-full transition-all duration-500"
              style={{ width: `${tempPct}%` }}
            />
          </div>

          <div className="mt-3 pt-2 border-t border-[#bfc7d1]/20 flex justify-between text-[11px] text-[#707881]">
            <span className="flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3 text-[#ba1a1a]" /> {t.high}: {thresholds.tempHigh}°C
            </span>
            <span className="flex items-center gap-0.5">
              <ArrowDownRight className="w-3 h-3 text-[#2c694e]" /> {t.low}: {thresholds.tempLow}°C
            </span>
          </div>
        </div>

        {/* Humidity Card */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-[#bfc7d1]/40 border-b-4 border-b-[#0077b6] shadow-xs hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#cde5ff]/40 flex items-center justify-center text-[#0077b6]">
              <Droplets className="w-5 h-5" />
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#cde5ff] text-[#001d32]">
              {t.healthy}
            </span>
          </div>

          <p className="text-xs font-semibold text-[#707881]">{t.humidity}</p>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-3xl font-extrabold text-[#191c1e]">
              {sensor.humidity.toFixed(0)}
            </span>
            <span className="text-xs text-[#707881]">{t.unitPercent}</span>
          </div>

          {/* Visual Bar */}
          <div className="w-full bg-[#e6e8ea] h-2 rounded-full overflow-hidden mt-3">
            <div
              className="bg-[#0077b6] h-full rounded-full transition-all duration-500"
              style={{ width: `${humPct}%` }}
            />
          </div>

          <div className="mt-3 pt-2 border-t border-[#bfc7d1]/20 flex justify-between text-[11px] text-[#707881]">
            <span className="flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3 text-[#ba1a1a]" /> {t.high}: {thresholds.humHigh}%
            </span>
            <span className="flex items-center gap-0.5">
              <ArrowDownRight className="w-3 h-3 text-[#2c694e]" /> {t.low}: {thresholds.humLow}%
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
