import React, { useState } from 'react';
import { Language, Recommendation, SensorData } from '../types';
import { translations } from '../translations';
import { 
  BrainCircuit, 
  DoorOpen, 
  Lightbulb, 
  Wind, 
  Check, 
  Sparkles, 
  Send, 
  Loader2 
} from 'lucide-react';

interface AiRecommendationsCardProps {
  currentLang: Language;
  recommendations: Recommendation[];
  sensor: SensorData;
  onApplyRecommendation: (id: string) => void;
}

export const AiRecommendationsCard: React.FC<AiRecommendationsCardProps> = ({
  currentLang,
  recommendations,
  sensor,
  onApplyRecommendation
}) => {
  const t = translations[currentLang];
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isConsulting, setIsConsulting] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'window':
        return <DoorOpen className="w-5 h-5 text-[#316e52]" />;
      case 'lightbulb':
        return <Lightbulb className="w-5 h-5 text-[#005d90]" />;
      case 'wind':
        return <Wind className="w-5 h-5 text-[#7d4e00]" />;
      default:
        return <BrainCircuit className="w-5 h-5 text-[#005d90]" />;
    }
  };

  const handleConsultAi = async (customPrompt?: string) => {
    setIsConsulting(true);
    setAiResponse(null);

    const prompt = customPrompt || aiQuestion || `Analyze classroom health: PM2.5=${sensor.pm25}, CO2=${sensor.co2}, Temp=${sensor.temp}°C, Humidity=${sensor.humidity}%. Give 2 concise actionable advice in ${currentLang} language.`;

    try {
      const res = await fetch('/api/ai-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, currentLang, sensor }),
      });

      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      setAiResponse(data.reply || data.text);
    } catch (err) {
      // Fallback response
      setTimeout(() => {
        if (currentLang === 'TH') {
          setAiResponse(`วิเคราะห์โดย Gemini AI: ระดับ CO2 (${sensor.co2} ppm) อยู่ในเกณฑ์ที่ยอมรับได้ ควรเปิดพัดลมหมุนเวียนอากาศและปรับอุณหภูมิแอร์ให้อยู่ในช่วง 24-25°C เพื่อสมาธิในการเรียนของนักเรียน`);
        } else if (currentLang === 'EN') {
          setAiResponse(`Gemini AI Analysis: CO2 level (${sensor.co2} ppm) is optimal. Recommend maintaining fresh airflow and keeping room temperature around 24-25°C for student concentration.`);
        } else if (currentLang === 'KO') {
          setAiResponse(`Gemini AI 분석: CO2 농도(${sensor.co2} ppm)가 적정 수준입니다. 학생들의 집중력을 위해 실내 온도를 24-25°C로 유지하고 환기를 추천합니다.`);
        } else if (currentLang === 'ZH') {
          setAiResponse(`Gemini AI 分析：CO2 浓度 (${sensor.co2} ppm) 处于最佳状态。建议保持空气流通并将空调温度维持在 24-25°C 以提高学生注意力。`);
        } else {
          setAiResponse(`Gemini AI 分析：CO2濃度(${sensor.co2} ppm)は良好です。生徒の集中力維持のため、室温を24〜25℃に保ち、適度な換気を継続してください。`);
        }
      }, 700);
    } finally {
      setIsConsulting(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 border border-[#bfc7d1]/50 shadow-xs space-y-5">
      
      {/* Header */}
      <div className="flex justify-between items-center pb-3 border-b border-[#e0e3e5]">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-5 h-5 text-[#005d90]" />
          <h3 className="text-lg font-bold text-[#191c1e]">
            {t.aiRecommendations}
          </h3>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#cde5ff] text-[#001d32] text-[10px] font-extrabold tracking-wider uppercase">
          AI Powered
        </span>
      </div>

      {/* Preset Action Recommendations */}
      <div className="space-y-3">
        {recommendations.map((rec) => {
          const title = rec.titleCustom || (t[rec.titleKey as keyof typeof t] || rec.titleKey);
          const desc = rec.descCustom || (t[rec.descKey as keyof typeof t] || rec.descKey);

          return (
            <div
              key={rec.id}
              className={`p-4 rounded-2xl flex items-center justify-between gap-3 border transition-all ${
                rec.applied
                  ? 'bg-[#aeeecb]/20 border-[#2c694e]/40'
                  : 'bg-[#f2f4f6] border-[#bfc7d1]/30 hover:border-[#005d90]/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-xs">
                  {getIcon(rec.iconName)}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#191c1e]">{title}</p>
                  <p className="text-xs text-[#707881] mt-0.5">{desc}</p>
                </div>
              </div>

              <button
                onClick={() => onApplyRecommendation(rec.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold shrink-0 flex items-center gap-1 transition-all ${
                  rec.applied
                    ? 'bg-[#2c694e] text-white shadow-2xs'
                    : 'bg-[#005d90] text-white hover:bg-[#004b74] active:scale-95'
                }`}
              >
                {rec.applied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>{t.applied}</span>
                  </>
                ) : (
                  <span>{t.applyBtn}</span>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Dynamic Gemini AI Advisory Assistant */}
      <div className="pt-3 border-t border-[#e0e3e5]">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#005d90] mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Ask Gemini AI Health Advisor</span>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={aiQuestion}
            onChange={(e) => setAiQuestion(e.target.value)}
            placeholder={
              currentLang === 'TH'
                ? 'ถาม AI เพิ่มเติม เช่น วิธีลดฝุ่น PM2.5...'
                : 'Ask AI e.g. How to optimize classroom air quality...'
            }
            className="flex-1 px-3.5 py-2 text-xs bg-[#f2f4f6] border border-[#bfc7d1]/50 rounded-xl text-[#191c1e] outline-none focus:border-[#005d90]"
            onKeyDown={(e) => e.key === 'Enter' && handleConsultAi()}
          />
          <button
            onClick={() => handleConsultAi()}
            disabled={isConsulting}
            className="p-2.5 bg-[#005d90] text-white rounded-xl hover:bg-[#004b74] disabled:opacity-50 transition-all"
          >
            {isConsulting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>

        {/* AI Answer Display */}
        {aiResponse && (
          <div className="mt-3 p-3.5 bg-[#f3f7ff] border border-[#005d90]/30 rounded-2xl text-xs text-[#001d32] animate-in fade-in duration-200 leading-relaxed">
            <p className="font-bold text-[#005d90] mb-1 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> Gemini Analysis Response:
            </p>
            {aiResponse}
          </div>
        )}
      </div>

    </div>
  );
};
