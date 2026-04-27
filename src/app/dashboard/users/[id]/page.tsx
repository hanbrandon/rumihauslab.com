'use client';

import { useState, useEffect, use } from 'react';
import { databases } from '../../../../lib/appwrite';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Shield,
  Mail,
  Calendar,
  Loader2,
  Check,
  User as UserIcon,
  Save,
  Clock,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const UsersCollectionID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || '';

interface UserProfile {
  $id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

const UserDetailPage = ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = use(params);
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [role, setRole] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    if (!DatabaseID || !UsersCollectionID) return;
    try {
      const response = await databases.getDocument(DatabaseID, UsersCollectionID, id);
      setUser(response as any);
      setRole(response.role);
    } catch (error) {
      console.error('Fetch user error:', error);
      router.push('/dashboard/users');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRole = async () => {
    if (!DatabaseID || !UsersCollectionID || !user) return;
    setSaving(true);
    try {
      await databases.updateDocument(DatabaseID, UsersCollectionID, id, {
        role: role,
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Update role error:', error);
      alert('Failed to update authorization level.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="animate-spin text-pure-blue mb-4" size={48} />
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          Loading Intelligence Profile...
        </p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto space-y-12">
      <Link
        href="/dashboard/users"
        className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors group cursor-pointer"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back to Personnel List
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column: Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-[2rem] md:rounded-[3rem] border border-slate-100 p-6 md:p-10 text-center space-y-8 soft-shadow md:sticky md:top-32">
            <div className="relative inline-block">
              <div className="h-40 w-40 rounded-[2.5rem] bg-slate-50 flex items-center justify-center text-slate-300">
                <UserIcon size={64} />
              </div>
              <div className="absolute -bottom-2 -right-2 h-12 w-12 bg-white rounded-2xl shadow-xl flex items-center justify-center text-pure-blue border border-slate-50">
                <Shield size={24} />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-1">
                {user.name}
              </h2>
              <p
                className={`text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full inline-block ${
                  user.role === 'ADMIN' ? 'bg-rose-50 text-rose-500' : 'bg-blue-50 text-pure-blue'
                }`}
              >
                Current Access: {user.role}
              </p>
            </div>

            <div className="space-y-4 pt-8 border-t border-slate-50 text-left">
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                    Email Pipeline
                  </p>
                  <p className="text-xs font-bold text-slate-900 truncate max-w-37.5">
                    {user.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                    Date Logged
                  </p>
                  <p className="text-xs font-bold text-slate-900">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Edit Authorization */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white rounded-[2rem] md:rounded-[3rem] border border-slate-100 p-6 md:p-12 soft-shadow">
            <div className="mb-10">
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">
                Access Authorization Level
              </h3>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Configure security clearance for this profile
              </p>
            </div>

            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['USER', 'ADMIN'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setRole(level)}
                    className={`p-6 rounded-3xl border-2 transition-all text-left group cursor-pointer ${
                      role === level
                        ? 'border-pure-blue bg-blue-50/50'
                        : 'border-slate-50 hover:border-slate-200 bg-slate-50/30'
                    }`}
                  >
                    <div
                      className={`h-10 w-10 rounded-xl flex items-center justify-center mb-4 transition-all ${
                        role === level ? 'bg-pure-blue text-white' : 'bg-white text-slate-300'
                      }`}
                    >
                      <Shield size={20} />
                    </div>
                    <p
                      className={`text-xs font-black uppercase tracking-widest ${
                        role === level ? 'text-slate-900' : 'text-slate-400'
                      }`}
                    >
                      {level}
                    </p>
                    <p className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-tight leading-relaxed">
                      {level === 'ADMIN'
                        ? 'Full administrative access to all nodes'
                        : 'Standard personnel access'}
                    </p>
                  </button>
                ))}
              </div>

              <div className="pt-8 border-t border-slate-50 flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 text-emerald-500 font-bold text-[10px] uppercase tracking-widest"
                    >
                      <Check size={16} />
                      Authorization Updated Successfully
                    </motion.div>
                  )}
                </div>

                <button
                  onClick={handleUpdateRole}
                  disabled={saving || role === user.role}
                  className="w-full md:w-auto flex items-center justify-center gap-3 px-10 py-5 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-pure-blue disabled:opacity-30 transition-all shadow-xl shadow-slate-900/10 cursor-pointer"
                >
                  {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                  Synchronize Changes
                </button>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-[2rem] border border-amber-100 p-6 md:p-8 flex flex-col md:flex-row gap-6">
            <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center text-amber-500 shrink-0 shadow-sm">
              <Shield size={24} />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-amber-900 mb-1">
                Security Notice
              </p>
              <p className="text-[10px] font-bold text-amber-700/70 uppercase tracking-widest leading-loose">
                Changing authorization levels takes immediate effect. Users may need to
                re-authenticate to refresh their local security tokens. Ensure all background
                verification is completed before an escalation to admin status.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailPage;
