// TripWise AI Auth API Client
import { getApiUrl, safeFetchJson } from './client';

export const registerApi = async (formData) => {
  try {
    const res = await fetch(getApiUrl('/api/auth/register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const loginApi = async (formData) => {
  try {
    const res = await fetch(getApiUrl('/api/auth/login'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const fetchMeApi = async (token) => {
  try {
    const res = await fetch(getApiUrl('/api/auth/me'), {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const forgotPasswordApi = async (email) => {
  try {
    const res = await fetch(getApiUrl('/api/auth/forgot-password'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const googleAuthApi = async (googleData) => {
  try {
    const res = await fetch(getApiUrl('/api/auth/google'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(googleData)
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
