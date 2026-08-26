// TripWise AI Expenses API Client
import { getApiUrl } from './client';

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
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to add expense');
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
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch expenses');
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
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete expense');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
