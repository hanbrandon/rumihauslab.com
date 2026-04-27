'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { account, databases } from '../../lib/appwrite';
import { ID } from 'appwrite';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Loader2, Eye, EyeOff, ShieldAlert } from 'lucide-react';

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const UsersCollectionID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || '';
const ADMIN_SECRET = process.env.NEXT_PUBLIC_ADMIN_SECRET;

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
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
        // Not logged in
      }
    };
    checkSession();
  }, [router]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Pre-processing
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    // Admin Passcode Check
    if (adminPasscode !== ADMIN_SECRET) {
      setError('Invalid Admin Passcode. Access denied.');
      setLoading(false);
      return;
    }

    // Validation
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      setLoading(false);
      return;
    }

    try {
      const user = await account.create(ID.unique(), cleanEmail, password, cleanName);
      const userId = user.$id;

      // Auto-create profile in database as ADMIN
      if (DatabaseID && UsersCollectionID) {
        try {
          await databases.createDocument(DatabaseID, UsersCollectionID, userId, {
            name: cleanName,
            email: cleanEmail,
            role: 'ADMIN',
            createdAt: new Date().toISOString(),
          });
        } catch (dbError: any) {
          console.error('Database profile creation failed:', dbError.message);
        }
      }

      await account.createEmailPasswordSession(cleanEmail, password);
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Signup error:', err);
      setError(err.message || 'Registration failed. Please check your data.');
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
          <div className="flex flex-col items-center gap-3">
            <div className="h-12 w-12 bg-blue-50 text-pure-blue rounded-2xl flex items-center justify-center mb-2">
              <ShieldAlert size={28} />
            </div>
            <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-1">
              Create Account
            </h1>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-loose">
              Join our network and manage your profile
            </p>
          </div>
        </div>

        <form onSubmit={handleSignup} className="w-full space-y-5">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 text-red-600 p-4 rounded-xl text-[11px] font-bold uppercase tracking-widest text-center border border-red-100"
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                Full Name
              </label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                Email Address
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@company.com"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                Password
              </label>
              <div className="relative">
                <input
                  required
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all pr-14 font-sans"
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

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">
                Confirm Password
              </label>
              <input
                required
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat your password"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all font-sans"
              />
            </div>

            {/* Divider */}
            <div className="py-4 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-100"></div>
              <span className="text-[9px] font-black text-slate-300 uppercase tracking-[0.2em]">
                Security Verification
              </span>
              <div className="h-px flex-1 bg-slate-100"></div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-blue-500 ml-1">
                Admin Passcode
              </label>
              <input
                required
                type="password"
                value={adminPasscode}
                onChange={(e) => setAdminPasscode(e.target.value)}
                placeholder="Enter secure passcode"
                className="w-full bg-blue-50/50 border-2 border-blue-100 rounded-2xl py-4 px-6 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue focus:bg-white transition-all font-sans"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 text-white rounded-2xl py-5 text-xs font-black uppercase tracking-[0.2em] hover:bg-pure-blue transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center mt-6 cursor-pointer"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : 'Create Account'}
          </button>
        </form>

        <div className="mt-12 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
          Authorized personnel only?{' '}
          <Link href="/login" className="text-pure-blue ml-2 hover:underline">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
