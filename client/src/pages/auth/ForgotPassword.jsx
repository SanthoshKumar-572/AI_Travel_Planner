import React, { useState } from 'react';
import { forgotPasswordApi } from '../../api/auth';

export const ForgotPassword = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);
    setError(null);

    const res = await forgotPasswordApi(email);
    setSubmitting(false);

    if (res.success) {
      setMessage(`Password reset instructions have been sent to ${email}. Please check your email inbox.`);
    } else {
      setError(res.error || 'Failed to send password reset request. Please check your email and try again.');
    }
  };

  return (
    <main className="grid grid-cols-1 lg:grid-cols-2 min-h-screen w-full bg-ivory-bg text-on-surface font-body-md antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Left Pane: Editorial Photography */}
      <div className="hidden lg:flex relative flex-col justify-end p-margin-page bg-surface-container-lowest overflow-hidden">
        <img 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Fort Kochi historic coastal architecture" 
          src="https://images.pexels.com/photos/1007427/pexels-photo-1007427.jpeg?auto=compress&cs=tinysrgb&w=1600" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />
        <div className="relative z-10 max-w-lg">
          <span className="font-label-mono text-label-mono text-inverse-primary uppercase tracking-widest block mb-4">Account Recovery</span>
          <h1 className="font-headline-xl text-headline-xl text-on-primary">Let's get you back on the road.</h1>
        </div>
      </div>

      {/* Right Pane: Form Canvas */}
      <div className="flex flex-col justify-between px-6 py-8 md:px-margin-page min-h-screen overflow-y-auto">
        {/* Brand Header */}
        <div 
          onClick={() => onNavigate('landing')}
          className="flex items-center gap-3 cursor-pointer group w-max pt-2"
        >
          <img src="/logo.png" alt="TripWise AI Logo" className="h-8 w-auto object-contain transition-transform group-hover:scale-105" />
          <span className="font-headline-md text-headline-md text-primary italic">
            TripWise <span className="font-label-mono text-xs uppercase not-italic text-secondary">AI</span>
          </span>
        </div>

        {/* Form Container */}
        <div className="max-w-md w-full mx-auto my-auto py-8">
          <div className="mb-8">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Reset Password</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Enter your email and we'll send instructions to reset your access.
            </p>
          </div>

          {message && (
            <div className="mb-6 p-4 bg-secondary-container/50 border border-secondary/40 text-on-secondary-container text-xs font-sans space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <span className="material-symbols-outlined text-base">mark_email_read</span>
                <span>Reset Link Dispatched</span>
              </div>
              <p>{message}</p>
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-error-container/40 border border-error/30 text-error text-xs rounded-md font-sans text-center">
              {error}
            </div>
          )}

          {!message ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="sr-only" htmlFor="forgot-email">Email Address</label>
                <input 
                  id="forgot-email" 
                  name="email" 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address" 
                  className="w-full bg-transparent border-0 border-b border-mist-divider focus:border-primary focus:outline-none focus:ring-0 px-0 py-3 font-body-md text-body-md text-primary placeholder:text-outline transition-colors"
                />
              </div>

              <div className="pt-4 flex flex-col gap-4">
                <button 
                  type="submit" 
                  disabled={submitting}
                  className="w-full bg-secondary text-on-secondary font-label-mono text-label-mono uppercase tracking-widest py-4 px-8 hover:opacity-90 transition-opacity flex justify-center items-center gap-2 shadow-sm"
                >
                  <span>{submitting ? 'Sending Request...' : 'Send Instructions'}</span>
                  <span className="material-symbols-outlined text-[18px]">mail</span>
                </button>

                <button 
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="w-full text-primary font-label-mono text-label-mono uppercase tracking-widest py-3 px-8 hover:bg-surface-container-low transition-colors flex justify-center items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  <span>Return to Sign In</span>
                </button>
              </div>
            </form>
          ) : (
            <button 
              type="button"
              onClick={() => onNavigate('login')}
              className="w-full bg-primary text-on-primary font-label-mono text-label-mono uppercase tracking-widest py-4 px-8 hover:opacity-90 transition-opacity flex justify-center items-center gap-2 shadow-sm"
            >
              <span>Back to Sign In</span>
            </button>
          )}
        </div>

        {/* Footer spacer */}
        <div className="pb-2 text-xs text-outline font-label-mono hidden md:block">
          © 2026 TripWise AI Editorial
        </div>
      </div>
    </main>
  );
};
