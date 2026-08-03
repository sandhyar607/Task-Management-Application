import React, { useState, useEffect } from 'react';

export default function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-slate-900 text-white px-4 py-2 rounded-xl shadow font-mono text-lg font-semibold tracking-wider">
      {time.toLocaleTimeString()}
    </div>
  );
}
