import { Sun, Cloud, CloudRain, Snowflake, CloudLightning } from 'lucide-react';

export const getWeatherTheme = (main) => {
  const themes = {
    Clear: {
      color: 'from-orange-400 to-yellow-500',
      icon: Sun,
      label: 'Soleado'
    },
    Clouds: {
      color: 'from-gray-400 to-blue-500',
      icon: Cloud,
      label: 'Nublado'
    },
    Rain: {
      color: 'from-blue-600 to-indigo-800',
      icon: CloudRain,
      label: 'Lluvia'
    },
    Snow: {
      color: 'from-blue-100 to-blue-300',
      icon: Snowflake,
      label: 'Nieve'
    },
    Thunderstorm: {
      color: 'from-purple-600 to-slate-900',
      icon: CloudLightning,
      label: 'Tormenta'
    }
  };
  return themes[main] || themes.Clear;
};