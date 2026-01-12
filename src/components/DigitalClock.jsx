import React, { useState, useEffect } from 'react';

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer); // Limpieza para evitar que la app se ponga lenta
  }, []);

  return (
    <div className="text-right">
      <p className="text-3xl font-black text-slate-800 tracking-tighter leading-none">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </p>
      <p className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mt-1">
        {time.toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'short' })}
      </p>
    </div>
  );
};

export default DigitalClock;