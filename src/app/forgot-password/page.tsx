'use client';

export const dynamic = 'force-dynamic';

import { useState } from 'react';
import { account } from '../../lib/appwrite';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Redirect URL should be your actual reset password page
      const redirectUrl = `${window.location.origin}/reset-password`;
      await account.createRecovery(email, redirectUrl);
      setSubmitted(true);
    } catch (err: any) {
      console.error('Recovery error:', err);
      setError(err.message || 'Failed to send recovery email. Verify your address.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white p-6">
      <div className="w-full max-w-100 flex flex-col items-center">
        <div className="mb-12 text-center">
          <Link href="/" className="inline-block mb-8">
            <span className="text-2xl font-display font-black tracking-tight text-slate-900 uppercase">
              RumiHaus <span className="text-pure-blue">Lab.</span>
            </span>
          </Link>
          <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-2">
            Recovery
          </h1>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-loose px-4">
            Reset synchronization keys for your staff account
          </p>
        </div>

        {submitted ? (
          <div className="w-full text-center space-y-8">
            <div className="bg-emerald-50 text-emerald-600 p-8 rounded-3xl border border-emerald-100">
              <p className="text-xs font-black uppercase tracking-widest leading-relaxed">
                Recovery protocol initiated. Please check your inbox for instructions.
              </p>
            </div>
            <Link
              href="/login"
              className="inline-block text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
            >
              Return to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleResetRequest} className="w-full space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-[11px] font-bold uppercase tracking-widest text-center border border-red-100">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                Registered Email
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.la"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 text-white rounded-2xl py-5 text-xs font-black uppercase tracking-[0.2em] hover:bg-pure-blue transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : 'Send Recovery Link'}
            </button>

            <Link
              href="/login"
              className="block text-center text-[11px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors pt-4"
            >
              Back to Sign In
            </Link>
          </form>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
