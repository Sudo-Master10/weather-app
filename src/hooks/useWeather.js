import { useState, useEffect } from 'react';
import { getWeatherData, getWeatherByCoords } from '../api/weatherService';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // EFECTO DE PERSISTENCIA: Cargar última búsqueda al abrir la app
  useEffect(() => {
    const lastCity = localStorage.getItem('lastCity');
    if (lastCity) {
      fetchWeather(lastCity);
    }
  }, []);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWeatherData(city);
      setWeather(data);
      // GUARDAR EN LOCAL STORAGE
      localStorage.setItem('lastCity', city);
    } catch (err) {
      setError("No se encontró la ciudad");
    } finally {
      setLoading(false);
    }
  };

  const fetchByCoords = async () => {
    if (!navigator.geolocation) return alert("Tu navegador no soporta geolocalización");
    
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      try {
        const { latitude, longitude } = pos.coords;
        const data = await getWeatherByCoords(latitude, longitude);
        setWeather(data);
        localStorage.setItem('lastCity', data.current.name);
      } catch (err) {
        setError("Error al obtener clima por ubicación");
      } finally {
        setLoading(false);
      }
    });
  };

  return { weather, loading, error, fetchWeather, fetchByCoords };
};