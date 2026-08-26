// TripWise AI API Client Base Service

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export const getApiUrl = (endpoint) => {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (API_BASE) {
    const baseWithoutTrailing = API_BASE.replace(/\/$/, '');
    if (baseWithoutTrailing.endsWith('/api') && cleanEndpoint.startsWith('/api/')) {
      return `${baseWithoutTrailing}${cleanEndpoint.substring(4)}`;
    }
    return `${baseWithoutTrailing}${cleanEndpoint}`;
  }
  return cleanEndpoint;
};

export const checkServerHealth = async () => {
  try {
    const res = await fetch(getApiUrl('/api/health'));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
