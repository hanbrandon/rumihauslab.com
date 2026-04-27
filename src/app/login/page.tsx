'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { account } from '../../lib/appwrite';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Loader2, Eye, EyeOff } from 'lucide-react';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      try {
        await account.get();
        router.push('/dashboard');
      } catch (err) {
        // Not logged in, stay on page
      }
    };
    checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const cleanEmail = email.trim().toLowerCase();

    try {
      await account.createEmailPasswordSession(cleanEmail, password);
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Login error:', err);
      setError('Invalid credentials. Please verify your email and password.');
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
            Sign In
          </h1>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-loose">
            Enter your credentials to access the laboratory console
          </p>
        </div>

        <form onSubmit={handleLogin} className="w-full space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl text-[11px] font-bold uppercase tracking-widest text-center border border-red-100">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
              Email Protocol
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. name@company.la"
              className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center ml-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                Security Key
              </label>
              <Link
                href="/forgot-password"
                className="text-[10px] font-black uppercase tracking-widest text-pure-blue hover:underline"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <input
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all pr-14"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-600 transition-colors cursor-pointer"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 text-white rounded-2xl py-5 text-xs font-black uppercase tracking-[0.2em] hover:bg-pure-blue transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center cursor-pointer"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : 'Unlock Console'}
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">
            New personnel?
          </p>
          <Link
            href="/signup"
            className="inline-block px-10 py-4 border-2 border-slate-100 rounded-2xl text-[11px] font-black uppercase tracking-widest text-slate-900 hover:border-pure-blue hover:text-pure-blue transition-all"
          >
            Create Staff Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
