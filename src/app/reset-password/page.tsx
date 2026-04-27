'use client';

export const dynamic = 'force-dynamic';

import { useState, Suspense } from 'react';
import { motion } from 'motion/react';
import { account } from '../../lib/appwrite';
import { Key, Loader2, CheckCircle, ArrowRight } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';

const ResetPasswordContent = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const searchParams = useSearchParams();
  const userId = searchParams.get('userId');
  const secret = searchParams.get('secret');

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passkeys do not match.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (!userId || !secret) throw new Error('Invalid recovery link.');
      await account.updateRecovery(userId, secret, password);
      setSuccess(true);
    } catch (err: any) {
      console.error('Reset failed:', err);
      setError(err.message || 'Failed to reset passkey.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-lg bg-white/80 backdrop-blur-2xl border border-white soft-shadow rounded-[3.5rem] overflow-hidden">
      <div className="p-12 md:p-16">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="h-20 w-20 rounded-3xl bg-pure-blue text-white flex items-center justify-center shadow-2xl mb-8">
            <Key size={36} />
          </div>
          <h1 className="font-display text-5xl font-black tracking-tight text-slate-900 leading-none mb-3">
            RESET <br /> <span className="text-pure-blue italic">PASSWORD.</span>
          </h1>
          <p className="text-slate-400 font-bold text-[11px] uppercase tracking-[0.3em] leading-relaxed">
            Choose a new secure password
          </p>
        </div>

        {!success ? (
          <form onSubmit={handleReset} className="space-y-8">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                New Password
              </label>
              <div className="relative group">
                <Key
                  className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-pure-blue transition-colors"
                  size={20}
                />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-50/80 border-2 border-slate-50 rounded-2xl py-5 pl-16 pr-6 text-base font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">
                Confirm Password
              </label>
              <div className="relative group">
                <Key
                  className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-pure-blue transition-colors"
                  size={20}
                />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-slate-50/80 border-2 border-slate-50 rounded-2xl py-5 pl-16 pr-6 text-base font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {error && (
              <div className="text-[11px] font-black uppercase tracking-widest text-red-500 text-center bg-red-50 p-4 rounded-xl border border-red-100">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="cursor-pointer group relative flex w-full items-center justify-center gap-4 rounded-2xl bg-slate-900 px-8 py-6 text-sm font-black uppercase tracking-[0.2em] text-white transition-all hover:bg-pure-blue hover:shadow-2xl hover:shadow-blue-500/30 active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  Save Password
                  <ArrowRight
                    size={20}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </>
              )}
            </button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={24} />
            </div>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">
              Password Reset Success
            </h3>
            <p className="text-slate-400 font-bold text-sm leading-relaxed mb-8">
              Your password has been successfully updated. You can now log in with your new
              credentials.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-pure-blue transition-all"
            >
              Go to Login
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1 flex items-center justify-center pt-32 pb-20 overflow-hidden relative">
        <div className="absolute inset-0 bg-float-dots opacity-40" />

        <div className="container relative z-10 mx-auto px-4 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full flex justify-center"
          >
            <Suspense
              fallback={
                <div className="w-full max-w-lg bg-white/80 backdrop-blur-2xl border border-white soft-shadow rounded-[3.5rem] p-24 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-6">
                    <Loader2 className="animate-spin text-pure-blue" size={48} />
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Loading recovery tools...
                    </p>
                  </div>
                </div>
              }
            >
              <ResetPasswordContent />
            </Suspense>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
