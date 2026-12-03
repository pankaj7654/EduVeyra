import React, { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, CheckCircle2, KeyRound, Lock, Mail, RefreshCw } from 'lucide-react';

export const ForgotPasswordPage: React.FC = () => {
  const { sendPasswordResetOtp, verifyPasswordResetOtp, setActiveView } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [dispatchedOtp, setDispatchedOtp] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const id = setInterval(() => setResendTimer((t) => t - 1), 1000);
    return () => clearInterval(id);
  }, [resendTimer]);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = sendPasswordResetOtp(email);
    if (!res.success) {
      setError(res.error || 'Could not send OTP.');
      return;
    }
    setDispatchedOtp(res.otp || null);
    setResendTimer(45);
    setStep(2);
  };

  const handleResend = () => {
    if (resendTimer > 0) return;
    const res = sendPasswordResetOtp(email);
    if (res.success && res.otp) {
      setDispatchedOtp(res.otp);
      setResendTimer(45);
    }
  };

  const handleVerifyAndReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    const res = verifyPasswordResetOtp(email, otp, newPassword);
    if (!res.success) {
      setError(res.error || 'Verification failed.');
      return;
    }
    setStep(3);
    setTimeout(() => {
      setActiveView('login');
    }, 1800);
  };

  return (
    <div className="min-h-[78vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mx-auto">
            <KeyRound className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">Reset Password</h1>
          <p className="text-xs text-slate-500">
            {step === 1 && 'Enter your registered email to receive a 6-digit OTP code'}
            {step === 2 && `Enter the 6-digit OTP sent to ${email} and set a new password`}
            {step === 3 && 'Your password has been updated. Redirecting to login...'}
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
            {error}
          </div>
        )}

        {step === 1 && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Registered Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                  required
                  autoFocus
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold shadow-xs"
            >
              Send Verification OTP
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyAndReset} className="space-y-4">
            {dispatchedOtp && (
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center justify-between">
                <span>Email OTP Dispatched:</span>
                <span className="font-mono font-extrabold text-sm tracking-widest">
                  {dispatchedOtp}
                </span>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-slate-700">6-Digit OTP</label>
                <button
                  type="button"
                  disabled={resendTimer > 0}
                  onClick={handleResend}
                  className="text-xs font-semibold text-blue-700 disabled:text-slate-400 flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>{resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}</span>
                </button>
              </div>
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit code"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-center font-mono text-lg tracking-widest focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                required
                autoFocus
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">New Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-600"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-xs"
            >
              Verify OTP & Update Password
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <p className="text-sm font-bold text-slate-900">Password Updated Successfully</p>
            <button
              onClick={() => setActiveView('login')}
              className="px-5 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold"
            >
              Proceed to Login Now
            </button>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 text-center">
          <button
            onClick={() => setActiveView('login')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-blue-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Login</span>
          </button>
        </div>
      </div>
    </div>
  );
};
