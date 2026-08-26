/**
 * Weather API Client Service
 */
import { getApiUrl } from './client';

export const fetchWeatherApi = async (city) => {
  try {
    const res = await fetch(getApiUrl(`/api/weather?city=${encodeURIComponent(city || 'Goa')}`));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
