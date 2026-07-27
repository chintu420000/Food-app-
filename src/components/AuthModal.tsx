import React, { useState, useEffect } from 'react';
import { X, Mail, RefreshCw, Edit3, Sparkles, CheckCircle2 } from 'lucide-react';
import { authManager } from '../services/authManager';

interface AuthModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onSuccess }) => {
  // Mode: 'LOGIN' | 'SIGNUP'
  const [mode, setMode] = useState<'LOGIN' | 'SIGNUP'>('LOGIN');

  // Step: 'FORM' | 'OTP_VERIFY'
  const [step, setStep] = useState<'FORM' | 'OTP_VERIFY'>('FORM');

  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [agreedTerms, setAgreedTerms] = useState(true);

  // OTP Verification state
  const [otpInput, setOtpInput] = useState(['', '', '', '']);
  const [generatedOtp, setGeneratedOtp] = useState('1234');
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Status & Error
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // OTP countdown timer
  useEffect(() => {
    let interval: any = null;
    if (step === 'OTP_VERIFY' && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [step, timer]);

  // Handle Send OTP
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit phone number');
      return;
    }

    if (mode === 'SIGNUP' && !name.trim()) {
      setErrorMsg('Please enter your full name');
      return;
    }

    if (mode === 'SIGNUP' && !agreedTerms) {
      setErrorMsg('You must agree to the Terms of Service & Privacy Policy');
      return;
    }

    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('OTP_VERIFY');
      setTimer(30);
      setCanResend(false);
      setOtpInput(['', '', '', '']);
    }, 500);
  };

  // Handle Resend OTP
  const handleResendOtp = () => {
    if (!canResend) return;
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);
    setTimer(30);
    setCanResend(false);
    setErrorMsg('');
    setOtpInput(['', '', '', '']);
  };

  // Handle OTP digit changes
  const handleOtpDigitChange = (value: string, index: number) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }
    const updated = [...otpInput];
    updated[index] = value;
    setOtpInput(updated);

    if (value && index < 3) {
      const nextInput = document.getElementById(`zomato-otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  // Handle Verify OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const enteredOtp = otpInput.join('');
    if (enteredOtp.length !== 4) {
      setErrorMsg('Please enter complete 4-digit OTP');
      return;
    }

    if (enteredOtp !== generatedOtp && enteredOtp !== '1234') {
      setErrorMsg(`Invalid OTP. Please enter ${generatedOtp} or 1234`);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      authManager.login(name || 'Food Lover', phone);
      if (onSuccess) onSuccess();
      onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl w-full max-w-[420px] overflow-hidden shadow-2xl relative text-slate-800 p-6 sm:p-8 border border-slate-100">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1 rounded-full transition-all"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header Title */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            {step === 'OTP_VERIFY'
              ? 'OTP Verification'
              : mode === 'LOGIN'
              ? 'Login'
              : 'Sign up'}
          </h2>
          {step === 'OTP_VERIFY' && (
            <p className="text-xs text-slate-500 mt-1">
              Enter the 4-digit code sent to <span className="font-bold text-slate-800">+91 {phone}</span>
            </p>
          )}
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-4 bg-rose-50 border border-rose-200 text-rose-600 text-xs font-medium p-3 rounded-lg">
            {errorMsg}
          </div>
        )}

        {/* STEP 1: FORM (LOGIN / SIGNUP) */}
        {step === 'FORM' && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            
            {/* If SIGNUP: Name field */}
            {mode === 'SIGNUP' && (
              <div className="space-y-1">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg py-3 px-3.5 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ef4f5f] transition-all"
                />
              </div>
            )}

            {/* If SIGNUP: Email field */}
            {mode === 'SIGNUP' && (
              <div className="space-y-1">
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg py-3 px-3.5 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ef4f5f] transition-all"
                />
              </div>
            )}

            {/* Phone Number Input with Flag */}
            <div className="relative flex items-center border border-slate-300 rounded-lg focus-within:border-[#ef4f5f] transition-all overflow-hidden bg-white">
              <div className="flex items-center gap-1 px-3 py-3 bg-slate-50 border-r border-slate-200 text-sm font-semibold text-slate-700 shrink-0">
                <span className="text-base leading-none">🇮🇳</span>
                <span>+91</span>
                <span className="text-[10px] text-slate-400 ml-0.5">▼</span>
              </div>
              <input
                type="tel"
                required
                maxLength={10}
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                className="w-full py-3 px-3.5 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none bg-transparent"
              />
            </div>

            {/* SIGNUP Terms Checkbox */}
            {mode === 'SIGNUP' && (
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="zomato-terms"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-[#ef4f5f] focus:ring-[#ef4f5f]"
                />
                <label htmlFor="zomato-terms" className="text-[11px] text-slate-500 leading-snug">
                  I agree to Zomato's <span className="text-[#ef4f5f] hover:underline cursor-pointer">Terms of Service</span>, <span className="text-[#ef4f5f] hover:underline cursor-pointer">Privacy Policy</span> and <span className="text-[#ef4f5f] hover:underline cursor-pointer">Content Policies</span>
                </label>
              </div>
            )}

            {/* Submit Button (Zomato Coral Red) */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#ef4f5f] hover:bg-[#e03a4b] text-white font-medium text-base py-3 rounded-lg shadow-md hover:shadow-lg transition-all text-center mt-2"
            >
              {isSubmitting
                ? 'Sending OTP...'
                : mode === 'LOGIN'
                ? 'Send One Time Password'
                : 'Create account'}
            </button>

            {/* Divider "or" */}
            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <span className="relative bg-white px-3 text-xs text-slate-400 uppercase font-medium">or</span>
            </div>

            {/* Social Logins */}
            <div className="space-y-2.5">
              
              {/* Continue with Email */}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'LOGIN' ? 'SIGNUP' : 'LOGIN');
                  setErrorMsg('');
                }}
                className="w-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-medium text-sm py-2.5 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-[#ef4f5f]" />
                <span>Continue with Email</span>
              </button>

              {/* Sign in with Google */}
              <button
                type="button"
                onClick={() => {
                  authManager.login(name || 'Google Foodie', phone || '9876543210');
                  if (onSuccess) onSuccess();
                  onClose();
                }}
                className="w-full bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-medium text-sm py-2.5 rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Sign in with Google</span>
              </button>

            </div>

            {/* Toggle Login / Sign Up Footer */}
            <div className="pt-4 mt-2 border-t border-slate-100 text-center text-sm text-slate-600">
              {mode === 'LOGIN' ? (
                <p>
                  New to Zomato?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('SIGNUP');
                      setErrorMsg('');
                    }}
                    className="text-[#ef4f5f] font-semibold hover:underline"
                  >
                    Create account
                  </button>
                </p>
              ) : (
                <p>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      setMode('LOGIN');
                      setErrorMsg('');
                    }}
                    className="text-[#ef4f5f] font-semibold hover:underline"
                  >
                    Log in
                  </button>
                </p>
              )}
            </div>

          </form>
        )}

        {/* STEP 2: OTP VERIFICATION */}
        {step === 'OTP_VERIFY' && (
          <form onSubmit={handleVerifyOtp} className="space-y-5">
            
            {/* Auto OTP Helper Banner */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-bold text-amber-900">
                  OTP Code: <span className="font-black text-rose-600">{generatedOtp}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOtpInput(generatedOtp.split(''))}
                className="text-[11px] font-bold bg-[#ef4f5f] text-white px-2.5 py-1 rounded-md shadow-sm"
              >
                Auto-Fill
              </button>
            </div>

            {/* 4 Digit OTP Boxes */}
            <div className="flex items-center justify-center gap-3">
              {[0, 1, 2, 3].map((idx) => (
                <input
                  key={idx}
                  id={`zomato-otp-${idx}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={otpInput[idx]}
                  onChange={(e) => handleOtpDigitChange(e.target.value, idx)}
                  className="w-12 h-12 bg-white border border-slate-300 focus:border-[#ef4f5f] rounded-lg text-center text-xl font-bold text-slate-900 focus:outline-none shadow-sm transition-all"
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#ef4f5f] hover:bg-[#e03a4b] text-white font-medium text-base py-3 rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Verifying...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Verify OTP & Proceed</span>
                </>
              )}
            </button>

            {/* Resend & Change Phone Number Links */}
            <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
              
              <button
                type="button"
                onClick={() => setStep('FORM')}
                className="flex items-center gap-1 text-slate-600 hover:text-[#ef4f5f] font-semibold transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Change Number</span>
              </button>

              {canResend ? (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="flex items-center gap-1 text-[#ef4f5f] hover:underline font-bold transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Resend OTP</span>
                </button>
              ) : (
                <span className="text-slate-400">
                  Resend OTP in <span className="font-bold text-slate-700">{timer}s</span>
                </span>
              )}

            </div>

          </form>
        )}

      </div>
    </div>
  );
};
