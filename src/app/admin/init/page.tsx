'use client';

import { useState } from 'react';
import { databases } from '../../../lib/appwrite';
import { Loader2, Database, CheckCircle2, AlertTriangle, Play } from 'lucide-react';

const DatabaseID = process.env.NEXT_PUBLIC_APPWRITE_DATABASE_ID || '';
const StationsID = process.env.NEXT_PUBLIC_APPWRITE_COLLECTION_ID || '';
const UsersID = process.env.NEXT_PUBLIC_APPWRITE_USERS_COLLECTION_ID || '';

export default function DbInitPage() {
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (msg: string) =>
    setLogs((prev) => [...prev, `${new Date().toLocaleTimeString()} - ${msg}`]);

  const initializeDatabase = async () => {
    if (!confirm('이 작업은 데이터베이스 설정을 자동 구성합니다. 계속하시겠습니까?')) return;

    setLoading(true);
    setLogs([]);
    addLog('🚀 데이터베이스 초기화 시작...');

    try {
      // 1. Users Collection Attributes Setup
      addLog('Setting up [Users] attributes...');
      try {
        await databases.createStringAttribute(DatabaseID, UsersID, 'name', 255, true);
        addLog('✅ [Users] name attribute created');
      } catch (e) {}
      try {
        await databases.createStringAttribute(DatabaseID, UsersID, 'email', 255, true);
        addLog('✅ [Users] email attribute created');
      } catch (e) {}
      try {
        await databases.createStringAttribute(DatabaseID, UsersID, 'role', 50, true);
        addLog('✅ [Users] role attribute created');
      } catch (e) {}
      try {
        await databases.createStringAttribute(DatabaseID, UsersID, 'createdAt', 100, true);
        addLog('✅ [Users] createdAt attribute created');
      } catch (e) {}

      // 2. Stations Collection Attributes Setup
      addLog('Setting up [Stations] attributes...');
      try {
        await databases.createStringAttribute(DatabaseID, StationsID, 'name', 255, true);
        addLog('✅ [Stations] name attribute created');
      } catch (e) {}
      try {
        await databases.createStringAttribute(DatabaseID, StationsID, 'phone', 50, true);
        addLog('✅ [Stations] phone attribute created');
      } catch (e) {}
      try {
        await databases.createStringAttribute(DatabaseID, StationsID, 'address', 512, true);
        addLog('✅ [Stations] address attribute created');
      } catch (e) {}
      try {
        await databases.createStringAttribute(DatabaseID, StationsID, 'location', 100, true);
        addLog('✅ [Stations] location attribute created');
      } catch (e) {}
      try {
        await databases.createStringAttribute(DatabaseID, StationsID, 'imageUrl', 1024, false);
        addLog('✅ [Stations] imageUrl attribute created');
      } catch (e) {}
      try {
        await databases.createFloatAttribute(DatabaseID, StationsID, 'lat', true);
        addLog('✅ [Stations] lat attribute created');
      } catch (e) {}
      try {
        await databases.createFloatAttribute(DatabaseID, StationsID, 'lng', true);
        addLog('✅ [Stations] lng attribute created');
      } catch (e) {}
      try {
        await databases.createFloatAttribute(DatabaseID, StationsID, 'rating', false);
        addLog('✅ [Stations] rating attribute created');
      } catch (e) {}

      addLog('🎉 모든 설정이 완료되었습니다! (이미 존재하던 필드는 생략됨)');
    } catch (err: any) {
      addLog(`❌ 에러 발생: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 p-8 flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white rounded-[3rem] overflow-hidden shadow-2xl">
        <div className="p-12 border-b border-slate-50">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-12 w-12 bg-blue-50 text-pure-blue rounded-2xl flex items-center justify-center">
              <Database size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
                Database Architect
              </h1>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                Appwrite Schema Auto-Initializer
              </p>
            </div>
          </div>

          <div className="bg-amber-50 rounded-2xl p-6 flex gap-4 border border-amber-100 mb-8">
            <AlertTriangle className="text-amber-500 shrink-0" size={24} />
            <p className="text-[11px] font-bold text-amber-700 leading-relaxed uppercase tracking-tighter">
              이 페이지는 컬렉션 내의 속성(Attributes)들을 자동으로 생성합니다. 컬렉션 자체는
              Appwrite 콘솔에서 먼저 생성되어 있어야 하며, 이미 존재하는 속성은 무시됩니다.
            </p>
          </div>

          <button
            onClick={initializeDatabase}
            disabled={loading}
            className="w-full flex items-center justify-center gap-3 py-6 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] hover:bg-pure-blue transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Play size={20} />}
            Run Schema Update
          </button>
        </div>

        <div className="bg-slate-50 p-12 max-h-64 overflow-y-auto">
          {logs.length === 0 ? (
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest text-center">
              Ready for deployment...
            </p>
          ) : (
            <div className="space-y-2">
              {logs.map((log, i) => (
                <p
                  key={i}
                  className="text-[10px] font-bold text-slate-500 font-mono flex items-center gap-2"
                >
                  <span className="text-pure-blue">›</span> {log}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
