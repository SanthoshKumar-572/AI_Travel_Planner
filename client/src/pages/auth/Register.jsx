import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useGoogleLogin } from '@react-oauth/google';
import { User, Mail, Lock, Eye, EyeOff, Leaf, Loader2 } from 'lucide-react';

export const Register = ({ onNavigate }) => {
  const { register, loginWithGoogle, authError } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');

  const validateForm = () => {
    if (!name.trim()) {
      setValidationError('Please enter your full name.');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email)) {
      setValidationError('Please enter a valid email address.');
      return false;
    }
    if (!password || password.length < 6) {
      setValidationError('Password must be at least 6 characters long.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError('');

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      const res = await register(name, email, password, password);
      if (res.success && onNavigate) {
        onNavigate('dashboard');
      }
    } catch (err) {
      setValidationError('An unexpected error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const googleLoginHandler = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setSubmitting(true);
      setValidationError('');
      try {
        const userInfoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` }
        });
        const googleUser = await userInfoRes.json();

        const res = await loginWithGoogle({
          name: googleUser.name || googleUser.given_name,
          email: googleUser.email,
          googleId: googleUser.sub,
          avatar: googleUser.picture
        });

        if (res.success && onNavigate) {
          onNavigate('dashboard');
        } else {
          setValidationError(res.error || 'Google authentication failed.');
        }
      } catch (err) {
        setValidationError('Failed to retrieve profile from Google. Please try again.');
      } finally {
        setSubmitting(false);
      }
    },
    onError: () => {
      setValidationError('Google Sign-In was cancelled or failed.');
    }
  });

  const errorMessage = validationError || authError;

  return (
    <main className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#F8F6F1] font-sans antialiased text-[#2C332E]">
      {/* Left Side — Travel Image */}
      <div className="hidden lg:flex relative flex-col justify-between p-10 xl:p-14 overflow-hidden select-none">
        <img
          src="/register-forest.jpg"
          alt="Peaceful mist-covered forest trail"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Subtle Warm Natural Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30" />

        {/* Branding in Top Left */}
        <div 
          onClick={() => onNavigate && onNavigate('landing')}
          className="relative z-10 flex items-center gap-2.5 cursor-pointer w-max group"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center transition-transform group-hover:scale-105">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-serif font-bold text-2xl tracking-tight">
            TripWise <span className="font-sans font-normal text-xs uppercase tracking-widest text-emerald-200 ml-0.5">AI</span>
          </span>
        </div>

        {/* Quiet Editorial Quote */}
        <div className="relative z-10 text-white max-w-sm">
          <p className="font-serif text-2xl font-light leading-snug drop-shadow-sm">
            "Every mountain top is within reach if you just keep climbing."
          </p>
          <p className="text-xs text-white/80 font-medium tracking-wide mt-2">
            PINE FOREST TRAIL — PACIFIC NORTHWEST
          </p>
        </div>
      </div>

      {/* Right Side — Authentication Form */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-14 min-h-screen bg-[#F8F6F1] overflow-y-auto">
        {/* Mobile Header Branding */}
        <div className="lg:hidden flex items-center justify-between mb-6">
          <div 
            onClick={() => onNavigate && onNavigate('landing')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-[#4B8561] flex items-center justify-center">
              <Leaf className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-[#1F2921] font-serif font-bold text-xl">
              TripWise <span className="font-sans font-normal text-xs uppercase tracking-wider text-[#4B8561]">AI</span>
            </span>
          </div>
        </div>

        {/* Center Content Box */}
        <div className="w-full max-w-sm sm:max-w-md mx-auto my-auto py-4">
          
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2921] tracking-tight">
              Start exploring
            </h1>
            <p className="text-sm text-[#6E756F] mt-1.5 font-normal">
              Create an account to begin your adventure.
            </p>
          </div>

          {/* Login / Sign Up Segmented Control Toggle */}
          <div className="bg-[#EAE7E0] p-1 rounded-full flex w-full max-w-[280px] mx-auto mb-8 shadow-inner" role="tablist" aria-label="Authentication modes">
            <button
              type="button"
              role="tab"
              aria-selected={false}
              onClick={() => onNavigate && onNavigate('login')}
              className="flex-1 py-1.5 text-xs sm:text-sm font-medium text-[#6E756F] hover:text-[#1F2921] rounded-full transition-all duration-200 cursor-pointer text-center"
            >
              Log In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={true}
              className="flex-1 py-1.5 text-xs sm:text-sm font-semibold text-[#1F2921] bg-white rounded-full shadow-xs transition-all duration-200 text-center cursor-default"
            >
              Sign Up
            </button>
          </div>

          {/* Validation / Auth Error Alert */}
          {errorMessage && (
            <div className="mb-6 p-3.5 bg-red-50 border border-red-200/80 text-red-700 text-xs rounded-xl font-medium text-center shadow-2xs">
              {errorMessage}
            </div>
          )}

          {/* Sign Up Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Full Name Field */}
            <div>
              <label htmlFor="reg-fullname" className="block text-xs font-semibold text-[#3F4641] mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[#8C928D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-fullname"
                  name="fullname"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full h-11 pl-10 pr-4 bg-[#EFECE5] border border-[#E2DFD7] focus:border-[#4B8561] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#4B8561] rounded-xl text-sm text-[#1F2921] placeholder:text-[#9EA39E] transition-all"
                />
              </div>
            </div>

            {/* Email Address Field */}
            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold text-[#3F4641] mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#8C928D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@example.com"
                  className="w-full h-11 pl-10 pr-4 bg-[#EFECE5] border border-[#E2DFD7] focus:border-[#4B8561] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#4B8561] rounded-xl text-sm text-[#1F2921] placeholder:text-[#9EA39E] transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="reg-password" className="block text-xs font-semibold text-[#3F4641] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#8C928D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reg-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 pl-10 pr-10 bg-[#EFECE5] border border-[#E2DFD7] focus:border-[#4B8561] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#4B8561] rounded-xl text-sm text-[#1F2921] placeholder:text-[#9EA39E] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C928D] hover:text-[#1F2921] transition-colors p-1 rounded-md"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 bg-[#4B8561] hover:bg-[#3D6E50] active:scale-[0.99] text-white font-medium text-sm rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing Up...</span>
                  </>
                ) : (
                  <span>Sign Up</span>
                )}
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="relative my-6 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E2DFD7]"></div>
            </div>
            <span className="relative bg-[#F8F6F1] px-3 text-xs text-[#8C928D] font-medium">
              or
            </span>
          </div>

          {/* Google Authentication ONLY */}
          <div>
            <button
              type="button"
              onClick={() => googleLoginHandler()}
              disabled={submitting}
              className="w-full h-11 bg-white border border-[#E2DFD7] hover:bg-[#F3F0EA] active:bg-[#ECE8E0] text-[#2C332E] font-medium text-sm rounded-xl flex items-center justify-center gap-3 transition-all cursor-pointer shadow-2xs hover:shadow-xs"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-6 pb-2 text-[11px] text-[#8C928D] space-y-1">
          <p>© 2024 TripWise AI. Rooted in exploration.</p>
          <p>
            By continuing, you agree to our{' '}
            <a href="#terms" onClick={(e) => e.preventDefault()} className="underline hover:text-[#1F2921] transition-colors">
              Terms of Service
            </a>{' '}
            &{' '}
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="underline hover:text-[#1F2921] transition-colors">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>
    </main>
  );
};

