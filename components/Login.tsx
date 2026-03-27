
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Mail, Lock, User, CheckCircle2, AlertCircle, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { UserData } from '../App';

const ERRORS = {
  INVALID_CREDENTIALS: "The email or password you entered is incorrect.",
  LOCKOUT: "Too many failed attempts. Please try again in 30 seconds.",
  EMAIL_DISPOSABLE: "Please use a permanent email address.",
  EMAIL_MALFORMED: "Please enter a valid email address.",
  PASSWORD_MISMATCH: "Passwords do not match.",
  REQUIRED: "Please fill in all required fields.",
  ALREADY_EXISTS: "An account with this email already exists.",
  NOT_FOUND: "No account found with this email."
};

interface LoginProps {
  onBack: () => void;
  onLogin: (data: UserData) => void;
  onForgotPassword: () => void;
  onGoHome: () => void;
  theme: 'light' | 'dark';
}

const Login: React.FC<LoginProps> = ({ onBack, onLogin, onForgotPassword, onGoHome, theme }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const validateEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const trackEvent = (type: string, details: any) => {
    const db = JSON.parse(localStorage.getItem('prepify_database') || '[]');
    db.push({
      type,
      timestamp: new Date().toISOString(),
      ...details
    });
    localStorage.setItem('prepify_database', JSON.stringify(db));
  };

  const getRegisteredUsers = (): any[] => {
    const users = localStorage.getItem('prepify_users_registry');
    return users ? JSON.parse(users) : [];
  };

  const saveUserToRegistry = (user: any) => {
    const users = getRegisteredUsers();
    users.push(user);
    localStorage.setItem('prepify_users_registry', JSON.stringify(users));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setGlobalError(null);
    setLoading(true);

    try {
      const email = formData.email.trim().toLowerCase();
      const password = formData.password;

      if (!validateEmail(email)) throw new Error(ERRORS.EMAIL_MALFORMED);
      if (!isLogin && !formData.name.trim()) throw new Error(ERRORS.REQUIRED);
      if (!isLogin && password !== formData.confirmPassword) throw new Error(ERRORS.PASSWORD_MISMATCH);

      await new Promise(resolve => setTimeout(resolve, 1200));

      const users = getRegisteredUsers();

      if (isLogin) {
        const foundUser = users.find(u => u.email === email);
        if (foundUser) {
          if (foundUser.password === password) {
            onLogin({
              email: foundUser.email,
              name: foundUser.name,
              lastSatScore: foundUser.lastSatScore || null,
              questionsSolved: foundUser.questionsSolved || 0,
              studyTimeSeconds: foundUser.studyTimeSeconds || 0,
              plan: foundUser.plan,
              signupDate: foundUser.signupDate
            });
            trackEvent('login_success', { email });
          } else {
            trackEvent('login_failed', { email, reason: 'Wrong password' });
            throw new Error(ERRORS.INVALID_CREDENTIALS);
          }
        } else {
          if (email === "test@prepify.com" && password === "pass") {
            onLogin({
              email: "test@prepify.com",
              name: "Premium Student",
              lastSatScore: 1540,
              questionsSolved: 1240,
              studyTimeSeconds: 45200,
              plan: "Pro",
              signupDate: new Date().toLocaleDateString()
            });
            trackEvent('login_success', { email: "test@prepify.com" });
          } else {
            trackEvent('login_failed', { email, reason: 'User not found' });
            throw new Error(ERRORS.NOT_FOUND);
          }
        }
      } else {
        if (users.some(u => u.email === email)) throw new Error(ERRORS.ALREADY_EXISTS);

        const newUser = {
          name: formData.name.trim(),
          email,
          password,
          plan: "Free",
          signupDate: new Date().toLocaleDateString(),
          questionsSolved: 0,
          studyTimeSeconds: 0,
          lastSatScore: null
        };
        saveUserToRegistry(newUser);
        trackEvent('registration_success', { email, name: newUser.name });
        
        onLogin({
          email: newUser.email,
          name: newUser.name,
          lastSatScore: null,
          questionsSolved: 0,
          studyTimeSeconds: 0,
          plan: "Free",
          signupDate: newUser.signupDate
        });
      }
    } catch (err: any) {
      setGlobalError(err.message);
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center p-6 animate-entrance transition-colors">
      <div className="max-w-md w-full">
        <div className="flex justify-between items-center mb-10">
          <button 
            onClick={onBack}
            className="group flex items-center gap-2 text-slate-400 hover:text-[#EC5E27] dark:hover:text-[#ff8c66] transition-all font-bold text-sm"
          >
            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
          <button 
            onClick={onGoHome}
            className="text-xl font-black text-[#00311F] dark:text-[#EC5E27] tracking-tighter hover:opacity-80 transition-opacity"
          >
            PREPIFY
          </button>
        </div>

        <div className={`bg-white dark:bg-slate-900 rounded-[32px] p-10 shadow-2xl border border-slate-100 dark:border-slate-800 relative overflow-hidden transition-colors ${isShaking ? 'animate-shake' : ''}`}>
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00311F] via-[#EC5E27] to-[#00311F] bg-[length:200%_100%] animate-gradient"></div>

          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#00311F]/10 dark:bg-[#00311F]/30 rounded-2xl text-[#00311F] dark:text-[#EC5E27] mb-6 shadow-inner">
              <ShieldCheck size={32} />
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-slate-500 dark:text-slate-400 font-medium">
              {isLogin ? 'Sign in to your account' : 'Join thousands of elite students'}
            </p>
          </div>

          {globalError && (
            <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-2xl flex items-start gap-3 text-red-600 dark:text-red-400 animate-in fade-in slide-in-from-top-2 duration-300">
              <AlertCircle size={20} className="shrink-0 mt-0.5" />
              <p className="text-xs font-bold leading-relaxed">{globalError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" size={18} />
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="E.g. John Doe" 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#EC5E27]/20 dark:focus:border-[#EC5E27]/50 focus:bg-white dark:focus:bg-slate-800 rounded-2xl py-4 pl-12 pr-4 outline-none transition-all font-medium text-slate-900 dark:text-white"
                    disabled={loading}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" size={18} />
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@university.edu" 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#EC5E27]/20 dark:focus:border-[#EC5E27]/50 focus:bg-white dark:focus:bg-slate-800 rounded-2xl py-4 pl-12 pr-4 outline-none transition-all font-medium text-slate-900 dark:text-white"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" size={18} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••" 
                  className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#EC5E27]/20 dark:focus:border-[#EC5E27]/50 focus:bg-white dark:focus:bg-slate-800 rounded-2xl py-4 pl-12 pr-12 outline-none transition-all font-medium text-slate-900 dark:text-white"
                  required
                  disabled={loading}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-widest ml-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 dark:text-slate-600" size={18} />
                  <input 
                    type="password" 
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="••••••••" 
                    className="w-full bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-[#EC5E27]/20 dark:focus:border-[#EC5E27]/50 focus:bg-white dark:focus:bg-slate-800 rounded-2xl py-4 pl-12 pr-4 outline-none transition-all font-medium text-slate-900 dark:text-white"
                    required
                    disabled={loading}
                  />
                </div>
              </div>
            )}

            {isLogin && (
              <div className="text-right">
                <button 
                  type="button"
                  onClick={onForgotPassword}
                  className="text-xs font-bold text-[#00311F] dark:text-[#EC5E27] hover:text-[#005232] transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-5 rounded-2xl font-extrabold transition-all active:scale-95 flex items-center justify-center gap-3 shadow-xl ${
                loading 
                  ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed border border-slate-200 dark:border-slate-700' 
                  : 'bg-[#00311F] text-white hover:bg-[#002114] shadow-[#00311F]/20 dark:shadow-none'
              }`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                isLogin ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              {isLogin ? "New to Prepify?" : "Already a member?"}{' '}
              <button 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setGlobalError(null);
                  setFormData({ name: '', email: '', password: '', confirmPassword: '' });
                }}
                className="text-[#00311F] dark:text-[#EC5E27] font-bold hover:underline ml-1"
              >
                {isLogin ? 'Create Account' : 'Log In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
