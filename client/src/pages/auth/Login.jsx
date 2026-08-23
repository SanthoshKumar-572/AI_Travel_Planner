import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export const Login = ({ onNavigate }) => {
  const { login, authError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await login(email, password);
    setSubmitting(false);
    if (res.success && onNavigate) {
      onNavigate('dashboard');
    }
  };

  const handleGoogleLogin = () => {
    setEmail('santhosh@example.com');
    setPassword('password123');
  };

  return (
    <main className="grid grid-cols-1 lg:grid-cols-2 min-h-screen w-full bg-ivory-bg text-on-surface font-body-md antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Left Pane: Editorial Photography */}
      <div className="hidden lg:flex relative flex-col justify-end p-12 lg:p-16 bg-surface-container-lowest overflow-hidden">
        <img 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Misty tea plantations in Munnar" 
          src="/login-bg.png" 
        />
        {/* Gradient Overlay for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/30 to-transparent" />
        {/* Anchor Content */}
        <div className="relative z-10 max-w-md">
          <span className="font-label-mono text-xs uppercase tracking-widest text-on-primary/80 block mb-2">
            WELCOME BACK
          </span>
          <h1 className="font-headline-xl text-3xl sm:text-4xl md:text-5xl font-bold text-on-primary leading-tight">
            Let's continue your journey.
          </h1>
        </div>
      </div>

      {/* Right Pane: Transactional Form Canvas */}
      <div className="flex flex-col justify-between p-8 md:p-14 min-h-screen overflow-y-auto bg-ivory-bg">
        {/* Top Header Logo */}
        <div>
          <div 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2.5 cursor-pointer group w-max"
          >
            <img src="/logo.png" alt="TripWise AI Logo" className="h-6 w-auto object-contain transition-transform group-hover:scale-105" />
            <span className="font-headline-md text-2xl font-bold text-primary italic">
              TripWise <span className="font-label-mono text-[11px] uppercase not-italic text-secondary font-normal tracking-wider ml-0.5">AI</span>
            </span>
          </div>
        </div>

        {/* Center Form Box */}
        <div className="max-w-md w-full mx-auto my-auto py-4">
          <div className="mb-6">
            <h2 className="font-headline-lg text-3xl font-bold text-primary mb-1.5">Sign In</h2>
            <p className="font-body-md text-sm text-on-surface-variant">Access your curated itineraries and saved destinations.</p>
          </div>

          {authError && (
            <div className="mb-5 p-3.5 bg-error-container/40 border border-error/30 text-error text-xs rounded-md font-sans text-center">
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="sr-only" htmlFor="login-email">Email Address</label>
              <input 
                id="login-email" 
                name="email" 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address" 
                className="w-full bg-surface-container-lowest border border-mist-divider/90 focus:border-primary focus:outline-none px-4 py-3 text-sm text-primary placeholder:text-outline/70 transition-colors shadow-2xs"
              />
            </div>

            <div>
              <label className="sr-only" htmlFor="login-password">Password</label>
              <input 
                id="login-password" 
                name="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password" 
                className="w-full bg-surface-container-lowest border border-mist-divider/90 focus:border-primary focus:outline-none px-4 py-3 text-sm text-primary placeholder:text-outline/70 transition-colors shadow-2xs"
              />
            </div>

            <div className="pt-0.5 pb-1">
              <button 
                type="button" 
                onClick={() => onNavigate('forgot-password')}
                className="font-label-mono text-xs text-secondary hover:text-primary transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <div className="space-y-3 pt-1">
              <button 
                type="submit" 
                disabled={submitting}
                className="w-full bg-secondary hover:bg-secondary/95 text-on-secondary font-label-mono text-xs font-semibold uppercase tracking-widest py-3.5 px-6 transition-all flex justify-center items-center gap-2 shadow-xs cursor-pointer"
              >
                <span>{submitting ? 'AUTHENTICATING...' : 'ENTER JOURNAL'}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>

              <button 
                type="button"
                onClick={handleGoogleLogin}
                className="w-full bg-surface-container-lowest border border-mist-divider hover:border-primary transition-all py-3.5 px-6 text-primary font-label-mono text-xs font-semibold uppercase tracking-widest flex justify-center items-center gap-3 shadow-xs cursor-pointer"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                <span>CONTINUE WITH GOOGLE</span>
              </button>
            </div>
          </form>

          <div className="mt-7 border-t border-mist-divider pt-5">
            <p className="font-body-md text-sm text-on-surface-variant">
              New to TripWise?{' '}
              <button 
                onClick={() => onNavigate('register')} 
                className="text-primary border-b border-primary hover:text-secondary hover:border-secondary transition-colors pb-0.5 ml-1 font-medium"
              >
                Begin here.
              </button>
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-[11px] text-outline font-label-mono hidden md:block pt-2">
          © 2026 TripWise AI Editorial
        </div>
      </div>
    </main>
  );
};
