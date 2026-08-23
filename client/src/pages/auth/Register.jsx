import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export const Register = ({ onNavigate }) => {
  const { register, authError } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setValidationError('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    const res = await register(name, email, password, confirmPassword);
    setSubmitting(false);
    if (res.success && onNavigate) {
      onNavigate('dashboard');
    }
  };

  const errorMessage = validationError || authError;

  return (
    <main className="grid grid-cols-1 lg:grid-cols-2 min-h-screen w-full bg-ivory-bg text-on-surface font-body-md antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Left Pane: Editorial Photography */}
      <div className="hidden lg:flex relative flex-col justify-end p-12 lg:p-16 bg-surface-container-lowest overflow-hidden">
        <img 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Misty mountain tea estate landscape" 
          src="/register-bg.jpg" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
        <div className="relative z-10 max-w-md">
          <span className="font-label-mono text-label-mono text-inverse-primary uppercase tracking-widest block mb-3 text-xs">
            BEGIN YOUR JOURNAL
          </span>
          <h1 className="font-headline-xl text-headline-xl text-on-primary font-semibold leading-tight">
            Start planning your next escape.
          </h1>
        </div>
      </div>

      {/* Right Pane: Form Canvas */}
      <div className="flex flex-col justify-between p-8 md:p-16 min-h-screen overflow-y-auto bg-ivory-bg">
        {/* Brand Header */}
        <div>
          <div 
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-3 cursor-pointer group w-max"
          >
            <img src="/logo.png" alt="TripWise AI Logo" className="h-7 w-auto object-contain transition-transform group-hover:scale-105" />
            <span className="font-headline-md text-headline-md text-primary italic font-bold">
              TripWise <span className="font-label-mono text-xs uppercase not-italic text-secondary font-normal">AI</span>
            </span>
          </div>
        </div>

        {/* Form Content */}
        <div className="max-w-md w-full mx-auto my-auto py-6">
          <div className="mb-8">
            <h2 className="font-headline-lg text-headline-lg text-primary font-bold mb-2">Create Account</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Create a journal to curate your future travels.</p>
          </div>

          {errorMessage && (
            <div className="mb-6 p-4 bg-error-container/40 border border-error/30 text-error text-xs rounded-md font-sans text-center">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="sr-only" htmlFor="reg-name">Full Name</label>
              <input 
                id="reg-name" 
                name="name" 
                type="text" 
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name" 
                className="w-full bg-surface-container-lowest border border-mist-divider/80 focus:border-primary focus:outline-none px-4 py-3.5 text-sm text-primary placeholder:text-outline/70 transition-colors shadow-2xs"
              />
            </div>

            <div>
              <label className="sr-only" htmlFor="reg-email">Email Address</label>
              <input 
                id="reg-email" 
                name="email" 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address" 
                className="w-full bg-surface-container-lowest border border-mist-divider/80 focus:border-primary focus:outline-none px-4 py-3.5 text-sm text-primary placeholder:text-outline/70 transition-colors shadow-2xs"
              />
            </div>

            <div>
              <label className="sr-only" htmlFor="reg-password">Password</label>
              <input 
                id="reg-password" 
                name="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password (min 6 chars)" 
                className="w-full bg-surface-container-lowest border border-mist-divider/80 focus:border-primary focus:outline-none px-4 py-3.5 text-sm text-primary placeholder:text-outline/70 transition-colors shadow-2xs"
              />
            </div>

            <div>
              <label className="sr-only" htmlFor="reg-confirmPassword">Confirm Password</label>
              <input 
                id="reg-confirmPassword" 
                name="confirmPassword" 
                type="password" 
                required 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password" 
                className="w-full bg-surface-container-lowest border border-mist-divider/80 focus:border-primary focus:outline-none px-4 py-3.5 text-sm text-primary placeholder:text-outline/70 transition-colors shadow-2xs"
              />
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                disabled={submitting}
                className="w-full bg-secondary hover:bg-secondary/95 text-on-secondary font-label-mono text-xs font-semibold uppercase tracking-widest py-4 px-6 transition-all flex justify-center items-center gap-2 shadow-xs cursor-pointer"
              >
                <span>{submitting ? 'CREATING JOURNAL...' : 'CREATE JOURNAL'}</span>
                <span className="material-symbols-outlined text-[16px]">add</span>
              </button>
            </div>
          </form>

          <div className="mt-8 border-t border-mist-divider pt-6">
            <p className="font-body-md text-sm text-on-surface-variant">
              Already a member?{' '}
              <button 
                onClick={() => onNavigate('login')} 
                className="text-primary border-b border-primary hover:text-secondary hover:border-secondary transition-colors pb-0.5 ml-1 font-medium"
              >
                Sign in.
              </button>
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-xs text-outline font-label-mono hidden md:block">
          © 2026 TripWise AI Editorial
        </div>
      </div>
    </main>
  );
};
