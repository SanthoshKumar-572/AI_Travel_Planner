// TripWise AI Auth API Client
import { getApiUrl } from './client';

export const registerApi = async (formData) => {
  try {
    const res = await fetch(getApiUrl('/api/auth/register'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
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
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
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
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Session expired');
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
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Password reset failed');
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
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Google authentication failed');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
