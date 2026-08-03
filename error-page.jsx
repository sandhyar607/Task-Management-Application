import React from 'react';
import { Link } from 'react-router-dom';

export default function ErrorPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4">
      <h1 className="text-6xl font-bold text-slate-800 mb-2">404</h1>
      <p className="text-slate-600 mb-6">Oops! Page not found.</p>
      <Link to="/" className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
        Back to Dashboard
      </Link>
    </div>
  );
}
