import React from 'react';
import Sidebar from '../components/Sidebar';

export default function GroupPage() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Workspaces & Groups</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
            <h3 className="font-semibold text-lg text-slate-800">Development Team</h3>
            <p className="text-sm text-slate-500 mt-1">Frontend and backend tasks tracking</p>
          </div>
        </div>
      </main>
    </div>
  );
}
