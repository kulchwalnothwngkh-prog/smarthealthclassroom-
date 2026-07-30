import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { X, Award, Heart, ShieldCheck, Cpu, Code2 } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  isOpen,
  onClose,
  currentLang
}) => {
  if (!isOpen) return null;
  const t = translations[currentLang];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="bg-[#f7f9fb] border border-[#bfc7d1]/60 rounded-3xl w-full max-w-xl p-6 md:p-8 shadow-2xl relative z-10 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#707881] hover:text-[#191c1e] hover:bg-[#eceef0] rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDs3Im_piXF1Zw2cgeHmqN91wDao38GfNlvCHoWqqRqwm7-UitKtkTVEQE0n0PgLd5rhcPoQOSPyFfvcjxil02E596JBSTva2Tq5BpYjhr7L50Iovcm_Qq2d03iwjhBMhp2ySFMHa0KYc1ecHlQ37EBgjzPKIglbBY7DMPzXRNUUQlZV0Gqr32n-gl57MAZfSKxlNC1pLUEy4e6Eer2L9J_vmfp30lHKHqvaBqbnuAzGPdKIUTOuDT" 
            alt="Logo"
            className="w-12 h-12 object-contain rounded-xl shadow-xs" 
            referrerPolicy="no-referrer"
          />
          <div>
            <h3 className="text-xl font-bold text-[#005d90]">{t.appName}</h3>
            <p className="text-xs text-[#707881]">{t.appSubName}</p>
          </div>
        </div>

        <div className="space-y-4 text-xs text-[#404850] leading-relaxed">
          
          <div className="p-4 bg-white rounded-2xl border border-[#bfc7d1]/40 flex items-start gap-3">
            <Award className="w-6 h-6 text-[#005d90] shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#191c1e] text-sm">Mahidol Public Health Innovation</p>
              <p className="mt-1">
                {currentLang === 'TH'
                  ? 'โครงการระบบตรวจสอบและวิเคราะห์สภาพแวดล้อมเพื่อสุขภาพและเพิ่มประสิทธิภาพการเรียนรู้ของนักเรียน พัฒนาขึ้นเพื่อส่งเสริมสุขภาวะในสถานศึกษา'
                  : 'Innovative IoT & AI health monitoring dashboard created to optimize air quality, comfort, and cognitive performance in schools.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-white rounded-2xl border border-[#bfc7d1]/40">
              <Cpu className="w-4 h-4 text-[#2c694e] mb-1" />
              <p className="font-bold text-[#191c1e]">Real-time IoT Sensors</p>
              <p className="text-[11px] text-[#707881] mt-0.5">PM2.5, CO2, Temp, Humidity</p>
            </div>

            <div className="p-3.5 bg-white rounded-2xl border border-[#bfc7d1]/40">
              <ShieldCheck className="w-4 h-4 text-[#005d90] mb-1" />
              <p className="font-bold text-[#191c1e]">Gemini AI Diagnostics</p>
              <p className="text-[11px] text-[#707881] mt-0.5">Proactive recommendations</p>
            </div>
          </div>

          <div className="p-4 bg-[#cde5ff]/30 rounded-2xl border border-[#005d90]/20 text-[#001d32]">
            <p className="font-bold mb-1">Supported Languages (5 ภาษา)</p>
            <p className="text-[11px]">🇹🇭 ไทย (Thai) • 🇺🇸 English • 🇰🇷 한국어 (Korean) • 🇨🇳 中文 (Chinese) • 🇯🇵 日本語 (Japanese)</p>
          </div>

        </div>

        <div className="mt-6 pt-4 border-t border-[#e0e3e5] text-center">
          <p className="text-[11px] text-[#707881] font-medium">
            {t.footerCopyright}
          </p>
          <button
            onClick={onClose}
            className="mt-4 px-6 py-2 bg-[#005d90] text-white text-xs font-bold rounded-xl hover:bg-[#004b74]"
          >
            {t.close}
          </button>
        </div>

      </div>
    </div>
  );
};
