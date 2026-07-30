import React, { useState } from 'react';
import { Language, SensorData } from '../types';
import { translations } from '../translations';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from 'recharts';

interface DataTrendsChartProps {
  currentLang: Language;
  currentSensor: SensorData;
}

export const DataTrendsChart: React.FC<DataTrendsChartProps> = ({
  currentLang,
  currentSensor
}) => {
  const t = translations[currentLang];
  const [timeframe, setTimeframe] = useState<'24h' | '6h'>('24h');

  // Generate trend points with smooth natural fluctuation leading up to current sensor values
  const generateTrendData = () => {
    const times = timeframe === '24h' 
      ? ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00', 'Current']
      : ['-5h', '-4h', '-3h', '-2h', '-1h', 'Now'];

    return times.map((time, idx) => {
      const isLast = idx === times.length - 1;
      const pm25Val = isLast ? currentSensor.pm25 : Math.max(5, currentSensor.pm25 + (Math.sin(idx * 1.2) * 8));
      const co2Val = isLast ? currentSensor.co2 : Math.max(380, currentSensor.co2 + (Math.cos(idx * 1.5) * 120));

      return {
        time,
        PM25: Number(pm25Val.toFixed(1)),
        CO2: Number(co2Val.toFixed(0)),
      };
    });
  };

  const chartData = generateTrendData();

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-[#bfc7d1]/50 shadow-xs">
      
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-[#191c1e]">
            {t.dataTrends}
          </h3>
          <p className="text-xs text-[#707881]">
            {t.dataTrendsSub}
          </p>
        </div>

        {/* Legend & Timeframe Switcher */}
        <div className="flex items-center gap-3">
          <div className="flex gap-3 text-xs font-semibold">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#2c694e]/10 text-[#2c694e]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2c694e]"></span>
              PM 2.5
            </span>
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#005d90]/10 text-[#005d90]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#005d90]"></span>
              CO2
            </span>
          </div>

          <div className="flex bg-[#e6e8ea] p-0.5 rounded-xl text-xs font-bold text-[#404850]">
            <button
              onClick={() => setTimeframe('24h')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                timeframe === '24h' ? 'bg-white text-[#005d90] shadow-xs' : 'hover:text-[#191c1e]'
              }`}
            >
              24h
            </button>
            <button
              onClick={() => setTimeframe('6h')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                timeframe === '6h' ? 'bg-white text-[#005d90] shadow-xs' : 'hover:text-[#191c1e]'
              }`}
            >
              6h
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Recharts Container */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPM" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2c694e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2c694e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorCO" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#005d90" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#005d90" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e3e5" />
            <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#707881' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" orientation="left" tick={{ fontSize: 11, fill: '#707881' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#707881' }} axisLine={false} tickLine={false} />
            
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(25, 28, 30, 0.9)',
                borderRadius: '12px',
                border: 'none',
                color: '#fff',
                fontSize: '12px',
                padding: '10px 14px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.15)'
              }}
            />

            <Area
              yAxisId="left"
              type="monotone"
              dataKey="PM25"
              name="PM2.5 (µg/m³)"
              stroke="#2c694e"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorPM)"
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="CO2"
              name="CO2 (ppm)"
              stroke="#005d90"
              strokeWidth={3}
              strokeDasharray="4 4"
              fillOpacity={1}
              fill="url(#colorCO)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};
