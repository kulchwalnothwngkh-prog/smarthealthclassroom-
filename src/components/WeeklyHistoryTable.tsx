import React from 'react';
import { HistoryRow, Language } from '../types';
import { translations } from '../translations';
import { exportToCSV } from '../lib/utils';
import { Download, Calendar } from 'lucide-react';

interface WeeklyHistoryTableProps {
  currentLang: Language;
  history: HistoryRow[];
  classroomName: string;
}

export const WeeklyHistoryTable: React.FC<WeeklyHistoryTableProps> = ({
  currentLang,
  history,
  classroomName
}) => {
  const t = translations[currentLang];

  const handleDownload = () => {
    const reportData = history.map(row => ({
      Date: row.date,
      HealthScore: row.score,
      PM25_µg_m3: row.pm25,
      CO2_ppm: row.co2,
      Status: row.status
    }));

    exportToCSV(reportData, `${classroomName}_Health_Report_7Days`);
  };

  const getStatusBadge = (status: HistoryRow['status']) => {
    switch (status) {
      case 'EXCELLENT':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase bg-[#aeeecb] text-[#0e5138]">
            {t.excellent.split(' ')[0]}
          </span>
        );
      case 'GOOD':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase bg-[#cde5ff] text-[#001d32]">
            {t.good.split(' ')[0]}
          </span>
        );
      case 'FAIR':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase bg-[#ffddb8] text-[#2a1700]">
            {t.fair.split(' ')[0]}
          </span>
        );
      case 'POOR':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase bg-[#ffdad6] text-[#93000a]">
            {t.poor.split(' ')[0]}
          </span>
        );
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-[#bfc7d1]/50 shadow-xs mt-6">
      
      {/* Table Header & Download Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#005d90]/10 flex items-center justify-center text-[#005d90]">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#191c1e]">
              {t.weeklyHistory}
            </h3>
            <p className="text-xs text-[#707881]">
              {t.weeklyHistorySub}
            </p>
          </div>
        </div>

        <button
          onClick={handleDownload}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#005d90] text-[#005d90] text-xs font-bold hover:bg-[#f3f7ff] active:scale-95 transition-all shadow-2xs"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{t.downloadReport}</span>
        </button>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#bfc7d1]/30 text-[#707881] text-xs uppercase tracking-wider bg-[#f2f4f6]/60">
              <th className="py-3 px-4 font-semibold">{t.date}</th>
              <th className="py-3 px-4 font-semibold">{t.avgScore}</th>
              <th className="py-3 px-4 font-semibold">{t.pm25Avg}</th>
              <th className="py-3 px-4 font-semibold">{t.co2Avg}</th>
              <th className="py-3 px-4 font-semibold">{t.status}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#bfc7d1]/20 text-xs text-[#191c1e]">
            {history.map((row) => (
              <tr key={row.id} className="hover:bg-[#f2f4f6]/40 transition-colors">
                <td className="py-3.5 px-4 font-bold text-[#005d90]">{row.date}</td>
                
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-16 h-2 bg-[#e6e8ea] rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#005d90] rounded-full" 
                        style={{ width: `${row.score}%` }} 
                      />
                    </div>
                    <span className="font-extrabold text-[#191c1e]">{row.score}</span>
                  </div>
                </td>

                <td className="py-3.5 px-4 text-[#404850] font-medium">
                  {row.pm25} {t.unitUg}
                </td>

                <td className="py-3.5 px-4 text-[#404850] font-medium">
                  {row.co2} {t.unitPpm}
                </td>

                <td className="py-3.5 px-4">
                  {getStatusBadge(row.status)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};
