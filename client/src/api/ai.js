// TripWise AI Assistant API Client
import { getApiUrl, safeFetchJson } from './client';

export const sendAIChatApi = async (tripId, question, token) => {
  try {
    const res = await fetch(getApiUrl('/api/ai/chat'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ tripId, question })
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
