// TripWise AI Expenses API Client
import { getApiUrl, safeFetchJson } from './client';

export const addExpenseApi = async (expenseData, token) => {
  try {
    const res = await fetch(getApiUrl('/api/expenses'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(expenseData)
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const fetchExpensesApi = async (tripId, token) => {
  try {
    const res = await fetch(getApiUrl(`/api/expenses/${tripId}`), {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteExpenseApi = async (id, token) => {
  try {
    const res = await fetch(getApiUrl(`/api/expenses/${id}`), {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await safeFetchJson(res);
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
