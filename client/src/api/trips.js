// TripWise AI Trips API Client
import { getApiUrl } from './client';

export const generateTripApi = async (tripData, token) => {
  try {
    const res = await fetch(getApiUrl('/api/trips/generate'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(tripData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to generate trip');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const fetchMyTripsApi = async (token) => {
  try {
    const res = await fetch(getApiUrl('/api/trips'), {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to fetch trips');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const fetchTripByIdApi = async (id, token) => {
  try {
    const res = await fetch(getApiUrl(`/api/trips/${id}`), {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Trip not found');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const regenerateDayApi = async (tripId, dayNumber, instruction, token) => {
  try {
    const res = await fetch(getApiUrl(`/api/trips/${tripId}/regenerate-day`), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ dayNumber, instruction })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update day');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const optimizeBudgetApi = async (tripId, targetBudget, token) => {
  try {
    const res = await fetch(getApiUrl(`/api/trips/${tripId}/optimize-budget`), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ targetBudget })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to optimize budget');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const selectPlanApi = async (tripId, selectedPlan, token) => {
  try {
    const res = await fetch(getApiUrl(`/api/trips/${tripId}/select-plan`), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ selectedPlan })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to select plan');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const fetchSharedTripApi = async (shareToken) => {
  try {
    const res = await fetch(getApiUrl(`/api/trips/share/${shareToken}`));
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Shared trip not found');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteTripApi = async (id, token) => {
  try {
    const res = await fetch(getApiUrl(`/api/trips/${id}`), {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to delete trip');
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
