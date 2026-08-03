import React from 'react';
import Sidebar from '../components/Sidebar';
import { useUser } from '../context/userContext';

export default function ProfilePage() {
  const { user } = useUser();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">User Profile</h1>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm max-w-lg">
          <div className="space-y-4">
            <div>
              <label className="text-xs text-slate-400 uppercase font-semibold">Name</label>
              <p className="text-slate-800 font-medium text-lg">{user?.name || 'User'}</p>
            </div>
            <div>
              <label className="text-xs text-slate-400 uppercase font-semibold">Email</label>
              <p className="text-slate-800 font-medium text-lg">{user?.email || 'N/A'}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
