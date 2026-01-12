import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const getWeatherData = async (city) => {
  // Obtenemos clima actual y pronóstico en paralelo (mejor rendimiento)
  const [current, forecast] = await Promise.all([
    axios.get(`${BASE_URL}/weather`, { params: { q: city, appid: API_KEY, units: 'metric', lang: 'es' } }),
    axios.get(`${BASE_URL}/forecast`, { params: { q: city, appid: API_KEY, units: 'metric', lang: 'es' } })
  ]);

  return {
    current: current.data,
    // Filtramos para tener solo un dato por día (el API da cada 3 horas)
    forecast: forecast.data.list.filter((_, index) => index % 8 === 0)
  };
};

// Para las sugerencias de ciudades
export const getCitySuggestions = async (query) => {
  if (query.length < 3) return [];
  const response = await axios.get(`https://api.openweathermap.org/geo/1.0/direct`, {
    params: { q: query, limit: 5, appid: API_KEY }
  });
  return response.data;
};

export const getWeatherByCoords = async (lat, lon) => {
  const [current, forecast] = await Promise.all([
    axios.get(`${BASE_URL}/weather`, { params: { lat, lon, appid: API_KEY, units: 'metric', lang: 'es' } }),
    axios.get(`${BASE_URL}/forecast`, { params: { lat, lon, appid: API_KEY, units: 'metric', lang: 'es' } })
  ]);

  return {
    current: current.data,
    forecast: forecast.data.list.filter((_, index) => index % 8 === 0)
  };
};