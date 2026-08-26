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

export const safeFetchJson = async (res) => {
  const text = await res.text();
  if (!text || !text.trim()) {
    throw new Error(`Server returned an empty response (HTTP ${res.status}). Please verify backend server status.`);
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    if (text.trim().startsWith('<')) {
      throw new Error(`API endpoint not found (HTTP ${res.status}). Please check backend API server connection.`);
    }
    throw new Error(`Invalid server response: ${text.substring(0, 80)}`);
  }

  if (!res.ok) {
    throw new Error(data.message || `Request failed with HTTP ${res.status}`);
  }

  return data;
};

export const checkServerHealth = async () => {
  try {
    const res = await fetch(getApiUrl('/api/health'));
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
