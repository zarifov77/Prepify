
import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Mail, AlertCircle, CheckCircle2, Loader2, ShieldCheck, Lock, Eye, EyeOff } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
  onGoHome: () => void;
}

const ForgotPassword: React.FC<ForgotPasswordProps> = ({ onBack, onGoHome }) => {
  const [step, setStep] = useState<1 | 2 | 3 | 'success'>(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [sentPin, setSentPin] = useState<string>('');
  const [passwords, setPasswords] = useState({ new: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [showPass, setShowPass] = useState(false);

  const otpRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  useEffect(() => {
    let timer: number;
    if (cooldown > 0) timer = window.setInterval(() => setCooldown(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid academic email address.");
      triggerShake();
      return;
    }

    setLoading(true);
    // Simulated delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    const pin = "1234"; // Fixed for demo/local use as requested
    setLoading(false);

    setSentPin(pin);
    setStep(2);
    setCooldown(60);
    setError("Security PIN sent to your email (Demo: 1234)");
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 3) otpRefs[index + 1].current?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) otpRefs[index - 1].current?.focus();
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const enteredPin = otp.join('');
    if (enteredPin.length < 4) return;

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setLoading(false);

    if (enteredPin === sentPin) {
      setStep(3);
      setError(null);
    } else {
      setError("Incorrect PIN. Please try again.");
      triggerShake();
      setOtp(['', '', '', '']);
      otpRefs[0].current?.focus();
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (passwords.new.length < 8) {
      setError("Password must be at least 8 characters long.");
      triggerShake();
      return;
    }
    if (passwords.new !== passwords.confirm) {
      setError("Passwords do not match.");
      triggerShake();
      return;
    }
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const registry = JSON.parse(localStorage.getItem('prepify_users_registry') || '[]');
    const userIndex = registry.findIndex((u: any) => u.email === email);
    if (userIndex !== -1) {
      registry[userIndex].password = passwords.new;
      localStorage.setItem('prepify_users_registry', JSON.stringify(registry));
    }

    setLoading(false);
    setStep('success');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 animate-entrance">
      <div className="max-w-md w-full">
        <div className="flex justify-between items-center mb-10">
          <button onClick={step === 1 ? onBack : () => setStep(1)} className="group flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-all font-bold text-sm">
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            {step === 1 ? 'Back to Login' : 'Start Over'}
          </button>
          <button onClick={onGoHome} className="text-xl font-black text-indigo-600 tracking-tighter hover:opacity-80 transition-opacity">
            PREPIFY
          </button>
        </div>

        <div className={`bg-white rounded-[32px] p-10 shadow-2xl border border-slate-100 relative overflow-hidden transition-all duration-500 ${isShaking ? 'animate-shake' : ''}`}>
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 bg-[length:200%_100%] animate-gradient"></div>

          {step === 1 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-50 rounded-2xl text-indigo-600 mb-6 shadow-inner"><Mail size={32} /></div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Reset Password</h2>
              <p className="text-slate-500 mb-10">Enter your email and we'll send a 4-digit PIN.</p>
              {error && (
                <div className="mb-6 p-4 rounded-2xl text-xs font-bold flex items-center gap-2 text-left bg-indigo-50 text-indigo-600 border border-indigo-100">
                  <AlertCircle size={16} className="shrink-0" />
                  {error}
                </div>
              )}
              <form onSubmit={handleEmailSubmit} className="space-y-6">
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@university.edu" className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-100 focus:bg-white rounded-2xl py-4 px-6 outline-none transition-all font-medium" required />
                <button type="submit" disabled={loading} className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-extrabold shadow-xl hover:bg-indigo-700 transition-all flex items-center justify-center gap-3">
                  {loading ? <Loader2 className="animate-spin" size={20} /> : 'Send PIN'}
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-50 rounded-2xl text-indigo-600 mb-6 shadow-inner"><ShieldCheck size={32} /></div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Verify PIN</h2>
              <p className="text-slate-500 mb-10 leading-relaxed">We've sent a code to <br /><span className="text-slate-900 font-bold">{email}</span></p>
              {error && (
                <div className="mb-6 p-4 rounded-2xl text-xs font-bold flex items-center gap-2 text-left bg-indigo-50 text-indigo-600 border border-indigo-100">
                  <AlertCircle size={16} className="shrink-0" />
                  {error}
                </div>
              )}
              <form onSubmit={handleOtpSubmit} className="space-y-8">
                <div className="flex justify-center gap-4">
                  {otp.map((digit, idx) => (
                    <input key={idx} ref={otpRefs[idx]} type="text" maxLength={1} value={digit} onChange={(e) => handleOtpChange(idx, e.target.value)} onKeyDown={(e) => handleOtpKeyDown(idx, e)} className="w-16 h-20 text-center text-3xl font-extrabold bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none shadow-inner" />
                  ))}
                </div>
                <button type="submit" disabled={loading || otp.some(d => !d)} className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-extrabold shadow-xl hover:bg-indigo-700 transition-all">Verify PIN</button>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="animate-in fade-in slide-in-from-right-4 duration-500 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-50 rounded-2xl text-indigo-600 mb-6 shadow-inner"><Lock size={32} /></div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">New Password</h2>
              <p className="text-slate-500 mb-10">Create a secure password for your account.</p>
              {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-xs font-bold border border-red-100">{error}</div>}
              <form onSubmit={handlePasswordSubmit} className="space-y-5">
                <div className="relative">
                  <input type={showPass ? "text" : "password"} value={passwords.new} onChange={(e) => setPasswords({...passwords, new: e.target.value})} placeholder="New Password" className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-100 focus:bg-white rounded-2xl py-4 px-6 outline-none" required />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <input type="password" value={passwords.confirm} onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} placeholder="Confirm Password" className="w-full bg-slate-50 border-2 border-transparent focus:border-indigo-100 focus:bg-white rounded-2xl py-4 px-6 outline-none" required />
                <button type="submit" disabled={loading} className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-extrabold shadow-xl hover:bg-indigo-700">Update Password</button>
              </form>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center animate-in fade-in zoom-in-95 duration-700">
              <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-8 shadow-inner"><CheckCircle2 size={48} /></div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-3">All Set!</h2>
              <p className="text-slate-500 mb-10">Your password has been reset successfully.</p>
              <button onClick={onBack} className="w-full py-5 bg-slate-900 text-white rounded-2xl font-extrabold shadow-xl hover:bg-indigo-600 transition-all">Back to Login</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
