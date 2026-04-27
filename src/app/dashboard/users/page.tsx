'use client';

export const dynamic = 'force-dynamic';

import { useState, useEffect } from 'react';
import { databases } from '../../../lib/appwrite';
import { motion } from 'motion/react';
import { Users, Search, ChevronRight, Shield, Mail, Calendar, Loader2, Filter } from 'lucide-react';
import Link from 'next/link';

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const UsersCollectionID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || '';

interface UserProfile {
  $id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

const UsersListPage = () => {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchUsers = async () => {
    if (!DatabaseID || !UsersCollectionID) {
      setLoading(false);
      return;
    }
    try {
      const response = await databases.listDocuments(DatabaseID, UsersCollectionID);
      setUsers(response.documents as any);
    } catch (error) {
      console.error('Fetch users error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-2 uppercase">
            Network <span className="text-pure-blue">Users.</span>
          </h1>
          <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">
            Managing laboratory personnel and permissions
          </p>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden soft-shadow">
        <div className="p-8 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-slate-100 rounded-2xl py-4 pl-14 pr-8 text-sm font-bold text-slate-900 outline-none focus:border-pure-blue transition-all"
            />
          </div>

          <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <Filter size={16} />
            <span>Total: {filteredUsers.length} Users</span>
          </div>
        </div>

        {/* Mobile View: Card List */}
        <div className="md:hidden divide-y divide-slate-100">
          {loading ? (
            <div className="p-12 text-center">
              <Loader2 className="animate-spin text-pure-blue mx-auto mb-4" size={32} />
              <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                Syncing Personnel...
              </div>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="p-12 text-center text-slate-300">
              <Users size={48} className="mx-auto mb-4 opacity-10" />
              <div className="text-[10px] font-black uppercase tracking-widest">
                No matching personnel
              </div>
            </div>
          ) : (
            filteredUsers.map((user) => (
              <div key={user.$id} className="p-6 space-y-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold uppercase text-lg shrink-0 group-hover:bg-pure-blue">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-black text-slate-900 uppercase tracking-tight truncate">
                      {user.name}
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-1">
                      {user.role} Authorization
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest shrink-0 ${
                      user.role === 'ADMIN'
                        ? 'bg-rose-50 text-rose-500'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {user.role}
                  </span>
                </div>

                <div className="bg-slate-50/50 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                    <Mail size={12} className="text-slate-300" />
                    {user.email}
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                    <Calendar size={12} className="text-slate-300" />
                    Joined{' '}
                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                  </div>
                </div>

                <Link
                  href={`/dashboard/users/${user.$id}`}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-pure-blue transition-all"
                >
                  View Permissions
                  <ChevronRight size={14} />
                </Link>
              </div>
            ))
          )}
        </div>

        {/* Desktop View: Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                <th className="px-8 py-6">Personnel Info</th>
                <th className="px-8 py-6">Authorization</th>
                <th className="px-8 py-6">Onboarded</th>
                <th className="px-8 py-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center">
                    <Loader2 className="animate-spin text-pure-blue mx-auto mb-4" size={32} />
                    <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                      Synchronizing Encrypted Data...
                    </div>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center text-slate-300">
                    <Users size={48} className="mx-auto mb-4 opacity-10" />
                    <div className="text-[10px] font-black uppercase tracking-widest">
                      No matching personnel found
                    </div>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.$id} className="group hover:bg-slate-50/50 transition-all">
                    <td className="px-8 py-8">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold uppercase text-lg group-hover:bg-pure-blue group-hover:text-white transition-all">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-black text-slate-900 uppercase tracking-tight mb-0.5">
                            {user.name}
                          </div>
                          <div className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5 uppercase">
                            <Mail size={12} />
                            {user.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-4 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                            user.role === 'ADMIN'
                              ? 'bg-rose-50 text-rose-500'
                              : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {user.role}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <div className="text-[11px] font-bold text-slate-400 uppercase flex items-center gap-1.5">
                        <Calendar size={12} />
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                      </div>
                    </td>
                    <td className="px-8 py-8 text-right">
                      <Link
                        href={`/dashboard/users/${user.$id}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest hover:bg-pure-blue transition-all active:scale-95 cursor-pointer"
                      >
                        Details
                        <ChevronRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersListPage;
