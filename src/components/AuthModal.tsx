import React, { useState } from 'react';
import { AuthMode, Language, User } from '../types';
import { translations } from '../translations';
import { X, Mail, Lock, User as UserIcon, Shield, Sparkles, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  mode: AuthMode;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
  currentLang: Language;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  mode,
  onClose,
  onLoginSuccess,
  currentLang
}) => {
  const [currentMode, setCurrentMode] = useState<'login' | 'register'>(
    mode === 'register' ? 'register' : 'login'
  );
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'teacher' | 'admin' | 'student'>('teacher');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  if (!mode) return null;
  const t = translations[currentLang];

  const handleFillDemo = () => {
    if (currentMode === 'login') {
      setEmail('teacher.mahidol@health.ac.th');
      setPassword('password123');
    } else {
      setFullName('Dr. Somchai Sukjai');
      setEmail('somchai.s@health.ac.th');
      setPassword('password123');
      setConfirmPassword('password123');
      setRole('teacher');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg(currentLang === 'TH' ? 'กรุณากรอกข้อมูลให้ครบถ้วน' : 'Please fill in all required fields');
      return;
    }

    if (currentMode === 'register' && password !== confirmPassword) {
      setErrorMsg(currentLang === 'TH' ? 'รหัสผ่านไม่ตรงกัน' : 'Passwords do not match');
      return;
    }

    const newUser: User = {
      id: 'usr-' + Date.now(),
      name: fullName || (email.split('@')[0].toUpperCase()),
      email,
      role,
    };

    setSuccessMsg(currentLang === 'TH' ? 'ดำเนินการสำเร็จ!' : 'Success!');
    setTimeout(() => {
      onLoginSuccess(newUser);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="absolute inset-0" 
        onClick={onClose} 
      />
      
      <div className="bg-[#f7f9fb] border border-[#bfc7d1]/60 rounded-3xl w-full max-w-md p-6 md:p-8 shadow-2xl relative z-10 animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#707881] hover:text-[#191c1e] hover:bg-[#eceef0] rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Tab Header */}
        <div className="flex border-b border-[#e0e3e5] mb-6 pt-2">
          <button
            onClick={() => {
              setCurrentMode('login');
              setErrorMsg('');
            }}
            className={`flex-1 py-3 text-center text-sm font-bold transition-all border-b-2 ${
              currentMode === 'login'
                ? 'border-[#005d90] text-[#005d90]'
                : 'border-transparent text-[#707881] hover:text-[#191c1e]'
            }`}
          >
            {t.login}
          </button>
          <button
            onClick={() => {
              setCurrentMode('register');
              setErrorMsg('');
            }}
            className={`flex-1 py-3 text-center text-sm font-bold transition-all border-b-2 ${
              currentMode === 'register'
                ? 'border-[#005d90] text-[#005d90]'
                : 'border-transparent text-[#707881] hover:text-[#191c1e]'
            }`}
          >
            {t.register}
          </button>
        </div>

        <h3 className="text-xl font-bold text-[#005d90] mb-1">
          {currentMode === 'login' ? t.loginTitle : t.registerTitle}
        </h3>
        <p className="text-xs text-[#707881] mb-5">
          {t.appSubName}
        </p>

        {/* Demo Fill Quick Action */}
        <button
          type="button"
          onClick={handleFillDemo}
          className="w-full mb-4 py-2 px-3 rounded-xl bg-[#cde5ff]/60 text-[#004b74] hover:bg-[#cde5ff] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#005d90]" />
          <span>{t.demoFill}</span>
        </button>

        {/* Error / Success Messages */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-[#ffdad6] text-[#93000a] text-xs font-semibold rounded-xl">
            {errorMsg}
          </div>
        )}
        {successMsg && (
          <div className="mb-4 p-3 bg-[#aeeecb] text-[#0e5138] text-xs font-semibold rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {currentMode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-[#404850] mb-1">
                {t.fullNameLabel}
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-[#707881] absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Dr. Somchai Sukjai"
                  className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#bfc7d1] rounded-xl text-sm text-[#191c1e] focus:border-[#005d90] focus:ring-1 focus:ring-[#005d90] outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#404850] mb-1">
              {t.emailLabel}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#707881] absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@health.ac.th"
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#bfc7d1] rounded-xl text-sm text-[#191c1e] focus:border-[#005d90] focus:ring-1 focus:ring-[#005d90] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#404850] mb-1">
              {t.passwordLabel}
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#707881] absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#bfc7d1] rounded-xl text-sm text-[#191c1e] focus:border-[#005d90] focus:ring-1 focus:ring-[#005d90] outline-none"
              />
            </div>
          </div>

          {currentMode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#404850] mb-1">
                  {t.confirmPasswordLabel}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#707881] absolute left-3 top-3" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#bfc7d1] rounded-xl text-sm text-[#191c1e] focus:border-[#005d90] focus:ring-1 focus:ring-[#005d90] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#404850] mb-1">
                  {t.roleLabel}
                </label>
                <div className="relative">
                  <Shield className="w-4 h-4 text-[#707881] absolute left-3 top-3" />
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as any)}
                    className="w-full pl-9 pr-4 py-2.5 bg-white border border-[#bfc7d1] rounded-xl text-sm text-[#191c1e] focus:border-[#005d90] outline-none"
                  >
                    <option value="teacher">{t.roleTeacher}</option>
                    <option value="admin">{t.roleAdmin}</option>
                    <option value="student">{t.roleStudent}</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {currentMode === 'login' && (
            <div className="flex items-center justify-between text-xs py-1">
              <label className="flex items-center gap-2 text-[#404850] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-[#bfc7d1] text-[#005d90] focus:ring-[#005d90]"
                />
                <span>{t.rememberMe}</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert(currentLang === 'TH' ? 'ระบบรีเซ็ตรหัสผ่านถูกส่งไปยังอีเมลของคุณแล้ว' : 'Password reset link sent to your email.'); }} className="text-[#005d90] font-semibold hover:underline">
                {t.forgotPassword}
              </a>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-[#005d90] hover:bg-[#004b74] text-white font-bold text-sm rounded-xl shadow-md active:scale-95 transition-all mt-4"
          >
            {currentMode === 'login' ? t.submitLogin : t.submitRegister}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-[#e0e3e5] text-center text-xs text-[#707881]">
          {currentMode === 'login' ? (
            <p>
              {t.noAccount}{' '}
              <button
                type="button"
                onClick={() => setCurrentMode('register')}
                className="text-[#005d90] font-bold hover:underline ml-1"
              >
                {t.register}
              </button>
            </p>
          ) : (
            <p>
              {t.hasAccount}{' '}
              <button
                type="button"
                onClick={() => setCurrentMode('login')}
                className="text-[#005d90] font-bold hover:underline ml-1"
              >
                {t.login}
              </button>
            </p>
          )}
        </div>

      </div>
    </div>
  );
};
