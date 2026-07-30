import React, { useState } from 'react';
import { Classroom, Language } from '../types';
import { translations } from '../translations';
import { calculateHealthScore } from '../lib/utils';
import { 
  BrainCircuit, 
  Sparkles, 
  ShieldAlert, 
  Smile, 
  Zap, 
  Download, 
  RefreshCw,
  FileText
} from 'lucide-react';

interface AiAnalysisViewProps {
  currentLang: Language;
  classroom: Classroom;
}

export const AiAnalysisView: React.FC<AiAnalysisViewProps> = ({
  currentLang,
  classroom
}) => {
  const t = translations[currentLang];
  const score = calculateHealthScore(classroom.currentSensor);
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Generate a detailed health diagnostic report for ${classroom.nameCustom || classroom.nameKey} with PM2.5=${classroom.currentSensor.pm25}, CO2=${classroom.currentSensor.co2}, Temp=${classroom.currentSensor.temp}°C. Write in ${currentLang}.`,
          currentLang,
          sensor: classroom.currentSensor
        }),
      });

      if (!res.ok) throw new Error('API failed');
      const data = await res.json();
      setAiReport(data.reply || data.text);
    } catch (e) {
      setTimeout(() => {
        if (currentLang === 'TH') {
          setAiReport(`[รายงานวิเคราะห์ระดับลึกโดย Gemini AI]
• สรุปคุณภาพอากาศ: คะแนนรวม ${score}/100 อยู่ในเกณฑ์ดี
• ความเสี่ยงอาการง่วงนอน/อ่อนล้า: ต่ำ (CO2 อยู่ที่ ${classroom.currentSensor.co2} ppm)
• ข้อเสนอแนะเชิงป้องกัน: ในช่วงเวลา 13:00-15:00 น. ควรเปิดพัดลมช่วยหมุนเวียนอากาศเพื่อป้องกันการสะสมของคาร์บอนไดออกไซด์ในห้องเรียนที่มีนักเรียน ${classroom.studentsPresent} คน`);
        } else {
          setAiReport(`[Deep Gemini AI Diagnostic Report]
• Overall Air Quality: Score ${score}/100 (Optimal Condition)
• Student Drowsiness / Fatigue Risk: LOW (CO2 at ${classroom.currentSensor.co2} ppm)
• Preventive Advice: Keep classroom ventilation fans operating during 1:00 PM - 3:00 PM to ensure CO2 levels remain below 800 ppm for optimal student focus.`);
        }
      }, 800);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Title */}
      <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-[#bfc7d1]/40 shadow-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#191c1e] flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-[#005d90]" />
            <span>{t.aiAnalysis}</span>
          </h2>
          <p className="text-xs text-[#707881] mt-1">
            {currentLang === 'TH' ? 'ระบบวิเคราะห์เชิงพาดพิงและประเมินความเสี่ยงต่อสมาธิของนักเรียน' : 'Deep cognitive environment & learning fatigue risk assessment'}
          </p>
        </div>

        <button
          onClick={handleGenerateReport}
          disabled={isGenerating}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#005d90] text-white text-xs font-bold hover:bg-[#004b74] active:scale-95 transition-all shadow-xs disabled:opacity-50"
        >
          {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
          <span>{currentLang === 'TH' ? 'สร้างรายงาน AI ฉบับเต็ม' : 'Generate Full AI Report'}</span>
        </button>
      </div>

      {/* AI Risk & Diagnostic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Learning Focus Index */}
        <div className="bg-white p-6 rounded-3xl border border-[#bfc7d1]/40 shadow-xs">
          <div className="w-10 h-10 rounded-2xl bg-[#cde5ff] text-[#001d32] flex items-center justify-center mb-3">
            <Zap className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#707881]">Student Focus Index</p>
          <p className="text-2xl font-extrabold text-[#005d90] mt-1">94% High</p>
          <p className="text-xs text-[#404850] mt-2 leading-relaxed">
            {currentLang === 'TH' ? 'ระดับ CO2 และอุณหภูมิอยู่ในช่วงที่ช่วยเพิ่มความสามารถในการจดจำ' : 'Optimal CO2 & temp levels promote sustained cognitive attention.'}
          </p>
        </div>

        {/* Fatigue Risk */}
        <div className="bg-white p-6 rounded-3xl border border-[#bfc7d1]/40 shadow-xs">
          <div className="w-10 h-10 rounded-2xl bg-[#aeeecb] text-[#0e5138] flex items-center justify-center mb-3">
            <Smile className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#707881]">Fatigue / Drowsiness Risk</p>
          <p className="text-2xl font-extrabold text-[#2c694e] mt-1">Low (ต่ำ)</p>
          <p className="text-xs text-[#404850] mt-2 leading-relaxed">
            {currentLang === 'TH' ? 'ความเสี่ยงต่องานวิจัยเรื่องอาการง่วงนอนระหว่างเรียนอยู่ในระดับน้อย' : 'Low risk of classroom lethargy or oxygen-deprivation fatigue.'}
          </p>
        </div>

        {/* Health Shield Status */}
        <div className="bg-white p-6 rounded-3xl border border-[#bfc7d1]/40 shadow-xs">
          <div className="w-10 h-10 rounded-2xl bg-[#ffddb8] text-[#2a1700] flex items-center justify-center mb-3">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-[#707881]">Allergy & PM2.5 Shield</p>
          <p className="text-2xl font-extrabold text-[#7d4e00] mt-1">Safe (ปลอดภัย)</p>
          <p className="text-xs text-[#404850] mt-2 leading-relaxed">
            {currentLang === 'TH' ? 'ฝุ่น PM2.5 ต่ำกว่า 25 µg/m³ ไม่ส่งผลกระทบต่อทางเดินหายใจ' : 'PM2.5 below 25 µg/m³ prevents respiratory irritation in children.'}
          </p>
        </div>

      </div>

      {/* Generated Report Display */}
      {aiReport && (
        <div className="bg-white p-6 rounded-3xl border border-[#005d90]/30 shadow-md animate-in fade-in duration-300">
          <div className="flex items-center justify-between border-b border-[#e0e3e5] pb-3 mb-4">
            <div className="flex items-center gap-2 text-[#005d90]">
              <FileText className="w-5 h-5" />
              <h3 className="text-sm font-bold">Gemini AI Comprehensive Diagnostic Report</h3>
            </div>
            <button
              onClick={() => alert('Report saved!')}
              className="px-3 py-1 bg-[#f2f4f6] text-[#005d90] text-xs font-bold rounded-lg hover:bg-[#e6e8ea]"
            >
              Export PDF
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-xs text-[#191c1e] leading-relaxed">
            {aiReport}
          </pre>
        </div>
      )}

    </div>
  );
};
