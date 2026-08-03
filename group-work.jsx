import React from 'react';
import Sidebar from '../components/Sidebar';

export default function GroupWork() {
  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-slate-800 mb-6">Group Work Details</h1>
      </main>
    </div>
  );
}
