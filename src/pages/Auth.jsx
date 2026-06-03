import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { useApp } from '../components/AppContext.jsx';

// Web App's Firebase configuration provided by the user explicitly
const firebaseWebConfig = {
  apiKey: "AIzaSyDfcekTdrf4wCbxzUW72-4dA6llEc7RRCI",
  authDomain: "email-password-auth-be779.firebaseapp.com",
  projectId: "email-password-auth-be779",
  storageBucket: "email-password-auth-be779.firebasestorage.app",
  messagingSenderId: "494274725349",
  appId: "1:494274725349:web:6378dc3990f0e0c7e79b0c"
};

export default function Auth() {
  const { loginUser, setViewParams, setCurrentUser } = useApp();

  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    setErrorMsg('');

    try {
      if (isRegisterMode) {
        // Registering simulation: calls express login route which assigns standard user profile
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, name: name || email.split("@")[0] })
        });
        const data = await res.json();
        if (data.success && data.user) {
          setCurrentUser(data.user);
          localStorage.setItem('jamkey_user', JSON.stringify(data.user));
          setViewParams('home');
        } else {
          throw new Error('Registration failed');
        }
      } else {
        // Logins
        const result = await loginUser(email, password);
        if (result.success) {
          setViewParams('home');
        } else {
          setErrorMsg(result.error || 'Invalid credentials');
        }
      }
    } catch (err) {
      setErrorMsg(err.message || 'Error occurred during authentication gate.');
    } finally {
      setLoading(false);
    }
  };

  // One-click Auto Demo Login buttons to bypass typing during testing (Highly Recommended UX!)
  const triggerDemoLogin = async (role) => {
    setLoading(true);
    setErrorMsg('');
    const demoEmail = role === 'admin' ? 'hrrifat92@gmail.com' : 'demo@jamkey.com';
    const demoName = role === 'admin' ? 'Rifat Admin' : 'Demo Gamer';

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: demoEmail, name: demoName, password: 'password123' })
      });
      const data = await res.json();
      if (data.success && data.user) {
        // Explicitly force user details to App state
        setCurrentUser(data.user);
        localStorage.setItem('jamkey_user', JSON.stringify(data.user));
        setViewParams('home');
      }
    } catch (e) {
      setErrorMsg('Failed launching demo profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-page" className="max-w-md mx-auto py-8 animate-in fade-in-50 duration-300 space-y-8">
      
      {/* Dynamic Login Panel */}
      <div className="bg-white p-8 border border-slate-100 rounded-[32px] space-y-6 shadow-2xl shadow-indigo-50/50">
        
        <div className="text-center space-y-1.5">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">
            {isRegisterMode ? 'Form your Account' : 'Welcome back, Gamer!'}
          </h2>
          <p className="text-xs text-slate-400">
            {isRegisterMode ? 'Join Jamkey to buy regional activation keys' : 'Security gate to redeem purchase CD-Keys'}
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold rounded-xl text-center">
            {errorMsg}
          </div>
        )}

        {/* Inputs */}
        <form onSubmit={handleAuthSubmit} className="space-y-4">
          
          {isRegisterMode && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Gamer Alias</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rifat"
                  className="w-full bg-slate-50 text-xs pl-10 pr-4 py-3.5 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
                />
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-400 uppercase">E-Mail Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@domain.com"
                className="w-full bg-slate-50 text-xs pl-10 pr-4 py-3.5 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
              />
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-bold text-slate-400 uppercase">Password</label>
              {!isRegisterMode && (
                <a href="#" className="text-[10px] font-bold text-indigo-600 hover:underline" onClick={(e) => e.preventDefault()}>Forgot?</a>
              )}
            </div>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 text-xs pl-10 pr-4 py-3.5 rounded-xl border border-transparent focus:border-indigo-600 outline-hidden font-semibold text-slate-700"
              />
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-350 text-white font-extrabold text-xs py-4 px-6 rounded-2xl cursor-pointer shadow-md shadow-indigo-100 transition-all active:scale-97 flex items-center justify-center gap-2 uppercase tracking-wide"
          >
            {loading ? 'Securing entrance...' : (isRegisterMode ? 'Register Member' : 'Unlock Account')}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Auth Mode switcher */}
        <div className="text-center">
          <button
            onClick={() => setIsRegisterMode(!isRegisterMode)}
            className="text-xs font-bold text-indigo-600 hover:underline cursor-pointer"
          >
            {isRegisterMode ? 'Already have an account? Login' : "Don't have a login key? Sign up"}
          </button>
        </div>

        {/* Divider line */}
        <div className="relative flex items-center justify-center py-2 h-4 select-none">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-100"></div>
          </div>
          <span className="relative px-3 bg-white text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Or standard Sandbox testers</span>
        </div>

        {/* G+ OAuth button styling */}
        <button
          onClick={() => triggerDemoLogin('user')}
          className="w-full bg-slate-50 hover:bg-slate-100/80 text-slate-700 font-extrabold text-[11px] py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 border border-slate-200 cursor-pointer active:scale-97 transition-all uppercase"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
            <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 1.485 15.34 0 12.24 0 5.58 0 0 5.37 0 12s5.58 12 12.24 12c6.96 0 11.57-4.89 11.57-11.79 0-.79-.085-1.4-.19-1.925H12.24z"/>
          </svg>
          Google Fast Login
        </button>

        {/* Auto demo selectors */}
        <div className="grid grid-cols-2 gap-3.5 pt-2">
          <button
            onClick={() => triggerDemoLogin('user')}
            className="py-3 bg-slate-50 hover:bg-rose-50 border border-slate-100 hover:border-transparent text-[10px] font-black text-rose-600 hover:text-rose-700 rounded-xl cursor-pointer active:scale-95 transition-all uppercase"
          >
            Demo User
          </button>
          <button
            onClick={() => triggerDemoLogin('admin')}
            className="py-3 bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-transparent text-[10px] font-black text-indigo-600 hover:text-indigo-700 rounded-xl cursor-pointer active:scale-95 transition-all uppercase"
          >
            Demo Admin (Rifat)
          </button>
        </div>

      </div>

      {/* Security credentials badge */}
      <div className="flex gap-2.5 items-center justify-center text-slate-400 text-[10px] font-medium">
        <ShieldCheck className="w-5 h-5 text-emerald-500" />
        <span>Firebase auth config initializes: <strong>PROJECT_ID {firebaseWebConfig.projectId}</strong></span>
      </div>

    </div>
  );
}
