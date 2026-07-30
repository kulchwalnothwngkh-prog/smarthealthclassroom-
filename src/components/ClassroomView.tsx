import React, { useState } from 'react';
import { Classroom, Language } from '../types';
import { translations } from '../translations';
import { calculateHealthScore } from '../lib/utils';
import { School, Users, Activity, Plus, CheckCircle2, AlertTriangle, ChevronRight } from 'lucide-react';

interface ClassroomViewProps {
  currentLang: Language;
  classrooms: Classroom[];
  selectedClassroom: Classroom;
  onSelectClassroom: (classroom: Classroom) => void;
  onAddClassroom: (name: string, capacity: number) => void;
}

export const ClassroomView: React.FC<ClassroomViewProps> = ({
  currentLang,
  classrooms,
  selectedClassroom,
  onSelectClassroom,
  onAddClassroom
}) => {
  const t = translations[currentLang];
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCap, setNewCap] = useState(30);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;
    onAddClassroom(newName, Number(newCap));
    setNewName('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-[#bfc7d1]/40 shadow-xs">
        <div>
          <h2 className="text-2xl font-bold text-[#191c1e] flex items-center gap-2">
            <School className="w-6 h-6 text-[#005d90]" />
            <span>{t.classroom}</span>
          </h2>
          <p className="text-xs text-[#707881] mt-1">
            {currentLang === 'TH' ? 'เลือกและจัดการสภาพแวดล้อมห้องเรียนทั้งหมด' : 'Monitor and manage all active classroom environments'}
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#005d90] text-white text-xs font-bold hover:bg-[#004b74] transition-all shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>{currentLang === 'TH' ? 'เพิ่มห้องเรียนใหม่' : 'Add New Classroom'}</span>
        </button>
      </div>

      {/* Classroom Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {classrooms.map((cls) => {
          const score = calculateHealthScore(cls.currentSensor);
          const isSelected = cls.id === selectedClassroom.id;
          const isNormal = score >= 70;

          return (
            <div
              key={cls.id}
              onClick={() => onSelectClassroom(cls)}
              className={`bg-white rounded-3xl p-6 border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-2 border-[#005d90] shadow-md ring-2 ring-[#005d90]/20'
                  : 'border-[#bfc7d1]/40 hover:border-[#005d90]/50 shadow-2xs hover:shadow-sm'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <span className="text-xs font-bold text-[#707881] bg-[#f2f4f6] px-2.5 py-1 rounded-md">
                    {cls.building}
                  </span>
                  {isSelected && (
                    <span className="px-2 py-0.5 rounded-full bg-[#005d90] text-white text-[10px] font-extrabold uppercase">
                      Active
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-[#191c1e] mb-1">
                  {cls.nameCustom || cls.nameKey}
                </h3>

                <p className="text-xs text-[#707881] flex items-center gap-1 mb-4">
                  <Users className="w-3.5 h-3.5 text-[#005d90]" />
                  <span>{cls.studentsPresent} / {cls.capacity} students</span>
                </p>

                {/* Score gauge mini banner */}
                <div className="p-3.5 bg-[#f7f9fb] rounded-2xl border border-[#bfc7d1]/30 flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-[#005d90]" />
                    <span className="text-xs font-semibold text-[#404850]">Health Score</span>
                  </div>
                  <span className={`text-xl font-extrabold ${isNormal ? 'text-[#005d90]' : 'text-[#ba1a1a]'}`}>
                    {score} <span className="text-xs text-[#707881] font-normal">/ 100</span>
                  </span>
                </div>

                {/* Sensor snapshot */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-[#f2f4f6] p-2 rounded-xl">
                    <span className="text-[10px] text-[#707881]">PM2.5:</span>
                    <p className="font-bold text-[#191c1e]">{cls.currentSensor.pm25} µg/m³</p>
                  </div>
                  <div className="bg-[#f2f4f6] p-2 rounded-xl">
                    <span className="text-[10px] text-[#707881]">CO2:</span>
                    <p className="font-bold text-[#191c1e]">{cls.currentSensor.co2} ppm</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-[#e0e3e5] flex items-center justify-between text-xs font-bold text-[#005d90]">
                <span>{currentLang === 'TH' ? 'ดูแดชบอร์ดห้องนี้' : 'Open Dashboard'}</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Classroom Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-xl border border-[#bfc7d1]">
            <h3 className="text-lg font-bold text-[#191c1e] mb-4">
              {currentLang === 'TH' ? 'เพิ่มห้องเรียนใหม่' : 'Add New Classroom'}
            </h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#404850] mb-1">
                  {currentLang === 'TH' ? 'ชื่อห้องเรียน' : 'Classroom Name'}
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Primary 4/2"
                  className="w-full px-3.5 py-2.5 bg-[#f2f4f6] border border-[#bfc7d1] rounded-xl text-xs outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#404850] mb-1">
                  {currentLang === 'TH' ? 'ความจุทั้งหมด (คน)' : 'Capacity (Students)'}
                </label>
                <input
                  type="number"
                  required
                  value={newCap}
                  onChange={(e) => setNewCap(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-[#f2f4f6] border border-[#bfc7d1] rounded-xl text-xs outline-none"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#bfc7d1] text-xs font-bold text-[#404850]"
                >
                  {t.close}
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-[#005d90] text-white text-xs font-bold"
                >
                  {currentLang === 'TH' ? 'บันทึก' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
