import React, { useState } from 'react';
import { Language, SensorData } from '../types';
import { translations } from '../translations';
import { X, Sliders, RotateCcw, Check } from 'lucide-react';

interface SensorSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSensor: SensorData;
  onUpdateSensor: (updated: Partial<SensorData>) => void;
  currentLang: Language;
}

export const SensorSimulatorModal: React.FC<SensorSimulatorModalProps> = ({
  isOpen,
  onClose,
  currentSensor,
  onUpdateSensor,
  currentLang
}) => {
  if (!isOpen) return null;
  const t = translations[currentLang];

  const [pm25, setPm25] = useState(currentSensor.pm25);
  const [co2, setCo2] = useState(currentSensor.co2);
  const [temp, setTemp] = useState(currentSensor.temp);
  const [humidity, setHumidity] = useState(currentSensor.humidity);

  const handleApply = () => {
    onUpdateSensor({
      pm25: Number(pm25),
      co2: Number(co2),
      temp: Number(temp),
      humidity: Number(humidity),
      timestamp: new Date().toISOString()
    });
    onClose();
  };

  const handleReset = () => {
    setPm25(12);
    setCo2(450);
    setTemp(24.5);
    setHumidity(55);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="bg-[#f7f9fb] border border-[#bfc7d1]/60 rounded-3xl w-full max-w-lg p-6 md:p-8 shadow-2xl relative z-10 animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-4 border-b border-[#e0e3e5] mb-6">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#005d90]" />
            <h3 className="text-lg font-bold text-[#191c1e]">{t.simulatorTitle}</h3>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-full hover:bg-[#eceef0]">
            <X className="w-5 h-5 text-[#707881]" />
          </button>
        </div>

        <p className="text-xs text-[#707881] mb-6">{t.simulatorSub}</p>

        {/* Sliders Grid */}
        <div className="space-y-5">
          
          {/* PM2.5 */}
          <div className="bg-white p-4 rounded-2xl border border-[#bfc7d1]/40">
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-[#191c1e]">{t.pm25}</span>
              <span className="text-[#005d90]">{pm25} {t.unitUg}</span>
            </div>
            <input
              type="range"
              min="0"
              max="150"
              value={pm25}
              onChange={(e) => setPm25(Number(e.target.value))}
              className="w-full h-2 bg-[#e6e8ea] rounded-lg appearance-none cursor-pointer accent-[#005d90]"
            />
            <div className="flex justify-between text-[10px] text-[#707881] mt-1">
              <span>0 (Safe)</span>
              <span>50 (Moderate)</span>
              <span>150 (Hazardous)</span>
            </div>
          </div>

          {/* CO2 */}
          <div className="bg-white p-4 rounded-2xl border border-[#bfc7d1]/40">
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-[#191c1e]">{t.co2}</span>
              <span className="text-[#005d90]">{co2} {t.unitPpm}</span>
            </div>
            <input
              type="range"
              min="350"
              max="2000"
              step="10"
              value={co2}
              onChange={(e) => setCo2(Number(e.target.value))}
              className="w-full h-2 bg-[#e6e8ea] rounded-lg appearance-none cursor-pointer accent-[#005d90]"
            />
            <div className="flex justify-between text-[10px] text-[#707881] mt-1">
              <span>350 (Fresh Air)</span>
              <span>1000 (Warning)</span>
              <span>2000 (Severe)</span>
            </div>
          </div>

          {/* Temp */}
          <div className="bg-white p-4 rounded-2xl border border-[#bfc7d1]/40">
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-[#191c1e]">{t.temperature}</span>
              <span className="text-[#005d90]">{temp} {t.unitC}</span>
            </div>
            <input
              type="range"
              min="16"
              max="38"
              step="0.5"
              value={temp}
              onChange={(e) => setTemp(Number(e.target.value))}
              className="w-full h-2 bg-[#e6e8ea] rounded-lg appearance-none cursor-pointer accent-[#005d90]"
            />
            <div className="flex justify-between text-[10px] text-[#707881] mt-1">
              <span>16°C</span>
              <span>24°C (Ideal)</span>
              <span>38°C</span>
            </div>
          </div>

          {/* Humidity */}
          <div className="bg-white p-4 rounded-2xl border border-[#bfc7d1]/40">
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-[#191c1e]">{t.humidity}</span>
              <span className="text-[#005d90]">{humidity} {t.unitPercent}</span>
            </div>
            <input
              type="range"
              min="20"
              max="95"
              value={humidity}
              onChange={(e) => setHumidity(Number(e.target.value))}
              className="w-full h-2 bg-[#e6e8ea] rounded-lg appearance-none cursor-pointer accent-[#005d90]"
            />
            <div className="flex justify-between text-[10px] text-[#707881] mt-1">
              <span>20% (Dry)</span>
              <span>55% (Ideal)</span>
              <span>95% (Humid)</span>
            </div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-8 pt-4 border-t border-[#e0e3e5]">
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 py-3 px-4 rounded-xl border border-[#bfc7d1] text-[#404850] hover:bg-[#eceef0] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.resetSimulation}</span>
          </button>

          <button
            type="button"
            onClick={handleApply}
            className="flex-1 py-3 px-4 rounded-xl bg-[#005d90] text-white hover:bg-[#004b74] text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
          >
            <Check className="w-3.5 h-3.5" />
            <span>{t.applySimulation}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
