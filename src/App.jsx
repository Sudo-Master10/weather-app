import React, { useState, useEffect } from 'react';
import { useWeather } from './hooks/useWeather';
import { getWeatherTheme } from './utils/weatherThemes';
import { motion, AnimatePresence } from 'framer-motion';
// Agregamos Navigation a los iconos
import { Search, Wind, Droplets, MapPin, Navigation } from 'lucide-react'; 
import { getCitySuggestions } from './api/weatherService';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// 1. IMPORTAMOS EL RELOJ (Asegúrate de haber creado el archivo en src/components/DigitalClock.jsx)
import DigitalClock from './components/DigitalClock'; // <--- NUEVO

function App() {
  const [city, setCity] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  
  // 2. EXTRAEMOS fetchByCoords DEL HOOK
  const { weather, loading, error, fetchWeather, fetchByCoords } = useWeather(); // <--- NUEVO: fetchByCoords

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (city.length > 2) {
        const res = await getCitySuggestions(city);
        setSuggestions(res);
      } else { setSuggestions([]); }
    }, 400);
    return () => clearTimeout(delayDebounceFn);
  }, [city]);

  const theme = weather 
    ? getWeatherTheme(weather.current.weather[0].main) 
    : { color: 'from-slate-50 to-blue-100', icon: Navigation };

  const themeColors = weather ? 'text-blue-600' : 'text-slate-400';

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-4 md:p-10 transition-all duration-1000 bg-gradient-to-br ${theme.color}`}>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl bg-white/70 backdrop-blur-3xl rounded-[2.5rem] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.1)] border border-white/40 overflow-hidden flex flex-col md:flex-row"
      >
        
        {/* LADO IZQUIERDO: Buscador y Clima Actual */}
        <div className="w-full md:w-2/5 p-8 border-b md:border-b-0 md:border-r border-white/20 bg-white/20">
          
          {/* 3. CABECERA CON BOTÓN GPS Y RELOJ (VA ANTES DEL BUSCADOR) */}
          <div className="flex justify-between items-center mb-8">
            <button 
              onClick={fetchByCoords}
              title="Usar mi ubicación"
              className="p-3 bg-white/80 rounded-2xl text-blue-500 hover:bg-blue-500 hover:text-white transition-all shadow-sm active:scale-95"
            >
              <Navigation size={20} />
            </button>
            <DigitalClock /> {/* <--- EL RELOJ DIGITAL AQUÍ */}
          </div>

          <div className="relative mb-8">
            <div className="flex items-center bg-white/80 rounded-2xl px-4 py-3 shadow-sm transition-all focus-within:ring-2 focus-within:ring-blue-400/50">
              <Search className="text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Busca una ciudad..."
                className="w-full bg-transparent px-3 outline-none text-slate-700 font-medium"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            
            <AnimatePresence>
              {suggestions.length > 0 && (
                <motion.div className="absolute w-full mt-2 bg-white/95 rounded-2xl shadow-2xl z-50 border border-slate-100 overflow-hidden">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => { fetchWeather(s.name); setSuggestions([]); setCity(s.name); }}
                      className="w-full text-left px-5 py-3 hover:bg-blue-50 text-slate-600 font-medium transition-all"
                    >
                      {s.name}, <span className="text-slate-400 text-xs">{s.country}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {weather && (
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-slate-500 mb-2">
                <MapPin size={16} />
                <span className="font-bold tracking-wider uppercase text-xs">{weather.current.name}</span>
              </div>
              <h1 className="text-7xl font-light text-slate-800 mb-2">{Math.round(weather.current.main.temp)}°</h1>
              <p className="text-lg text-slate-500 capitalize mb-6">{weather.current.weather[0].description}</p>
              
              <div className="flex justify-center md:justify-start">
                <theme.icon size={100} strokeWidth={1} className={`${themeColors} drop-shadow-2xl animate-bounce-slow`} />
              </div>
            </div>
          )}
        </div>

        {/* LADO DERECHO: Detalles y Gráfico */}
        <div className="w-full md:w-3/5 p-8 bg-white/10">
          {!weather ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
               <Navigation size={48} className="animate-pulse" />
               <p className="font-medium tracking-widest uppercase text-xs text-center">Busca una ciudad o usa el GPS para empezar</p>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Grilla de Detalles */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/50 p-4 rounded-3xl flex items-center gap-4 border border-white">
                  <div className="bg-blue-100 p-3 rounded-2xl text-blue-600"><Droplets size={20}/></div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black">HUMEDAD</p>
                    <p className="text-xl font-bold text-slate-800">{weather.current.main.humidity}%</p>
                  </div>
                </div>
                <div className="bg-white/50 p-4 rounded-3xl flex items-center gap-4 border border-white">
                  <div className="bg-teal-100 p-3 rounded-2xl text-teal-600"><Wind size={20}/></div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-black">VIENTO</p>
                    <p className="text-xl font-bold text-slate-800">{weather.current.wind.speed} m/s</p>
                  </div>
                </div>
              </div>

              {/* GRÁFICO PROFESIONAL */}
              <div className="h-48 w-full bg-white/40 p-6 rounded-3xl border border-white shadow-inner">
                <p className="text-[10px] font-black text-slate-400 mb-4 uppercase tracking-widest">Pronóstico Próximas Horas</p>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weather.forecast.slice(0, 6).map(d => ({ temp: Math.round(d.main.temp) }))}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip 
                      contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      labelStyle={{ display: 'none' }}
                    />
                    <Area type="monotone" dataKey="temp" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Pronóstico semanal */}
              <div className="flex justify-between gap-2 overflow-x-auto pb-2">
                {weather.forecast.slice(0, 5).map((day, i) => (
                  <div key={i} className="min-w-[75px] flex flex-col items-center p-3 rounded-2xl hover:bg-white/60 transition-all border border-transparent hover:border-white">
                    <p className="text-[10px] font-black text-slate-400 uppercase">
                      {new Date(day.dt * 1000).toLocaleDateString('es', { weekday: 'short' })}
                    </p>
                    <img src={`http://openweathermap.org/img/wn/${day.weather[0].icon}.png`} className="w-10 h-10" alt="icon" />
                    <p className="text-sm font-bold text-slate-800">{Math.round(day.main.temp)}°</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </motion.div>
    </div>
  );
}

export default App;