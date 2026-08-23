import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchMyTripsApi } from '../../api/trips';
import { fetchExpensesApi, addExpenseApi, deleteExpenseApi } from '../../api/expenses';

export const ExpenseTracker = () => {
  const { token } = useAuth();
  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [desc, setDesc] = useState('');
  const [amt, setAmt] = useState('');
  const [cat, setCat] = useState('Food');
  const [errorMsg, setErrorMsg] = useState(null);

  // Load user's trips on mount
  useEffect(() => {
    const loadTrips = async () => {
      if (token) {
        const res = await fetchMyTripsApi(token);
        if (res.success && res.data.trips.length > 0) {
          setTrips(res.data.trips);
          setSelectedTripId(res.data.trips[0]._id);
        }
      }
      setLoading(false);
    };
    loadTrips();
  }, [token]);

  // Load expenses whenever selected trip changes
  useEffect(() => {
    const loadExpenses = async () => {
      if (selectedTripId && token) {
        const res = await fetchExpensesApi(selectedTripId, token);
        if (res.success) {
          setExpenses(res.data.expenses);
        }
      }
    };
    loadExpenses();
  }, [selectedTripId, token]);

  const activeTrip = trips.find((t) => t._id === selectedTripId) || trips[0];

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!desc.trim() || !amt || !selectedTripId) return;
    setErrorMsg(null);

    const expensePayload = {
      tripId: selectedTripId,
      description: desc.trim(),
      amount: Number(amt),
      category: cat,
      date: new Date().toISOString().split('T')[0]
    };

    const res = await addExpenseApi(expensePayload, token);
    if (res.success) {
      setExpenses((prev) => [res.data.expense, ...prev]);
      setDesc('');
      setAmt('');
    } else {
      setErrorMsg(res.error || 'Failed to record expense.');
    }
  };

  const handleDelete = async (id) => {
    const res = await deleteExpenseApi(id, token);
    if (res.success) {
      setExpenses((prev) => prev.filter((item) => item._id !== id));
    }
  };

  const totalSpent = expenses.reduce((sum, item) => sum + (item.amount || 0), 0);
  const targetBudget = activeTrip?.budget || 0;
  const remaining = Math.max(0, targetBudget - totalSpent);

  return (
    <div className="max-w-4xl mx-auto space-y-10 font-sans">
      {/* Editorial Header */}
      <div className="border-b border-outline-variant/30 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary block mb-1">
            Financial Journal
          </span>
          <h1 className="font-serif text-4xl text-primary">Expense Log & Ledger</h1>
        </div>

        {trips.length > 0 && (
          <div className="w-full sm:w-auto">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-secondary mb-1">Select Active Trip</label>
            <select
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="w-full sm:w-64 px-4 py-2.5 rounded-xl border border-outline-variant/50 bg-background text-xs font-medium text-primary focus:outline-none focus:border-primary shadow-xs"
            >
              {trips.map((t) => (
                <option key={t._id} value={t._id}>
                  {t.fromLocation} → {t.destination} (₹{t.budget?.toLocaleString()})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {loading ? (
        <div className="p-12 text-center bg-surface border border-outline-variant/30 rounded-2xl">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs text-secondary uppercase tracking-wider">Loading financial records...</p>
        </div>
      ) : trips.length === 0 ? (
        <div className="p-12 text-center bg-surface border border-outline-variant/30 rounded-2xl space-y-3">
          <span className="material-symbols-outlined text-4xl text-secondary">payments</span>
          <h3 className="font-serif text-2xl text-primary font-bold">No active trip found</h3>
          <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
            Please create a trip plan first before logging trip expenses.
          </p>
        </div>
      ) : (
        <>
          {/* Financial Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface border border-outline-variant/30 p-6 space-y-2 rounded-2xl shadow-xs">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary block">Total Allocated</span>
              <span className="font-serif text-3xl font-semibold text-primary">₹{targetBudget.toLocaleString()}</span>
            </div>
            <div className="bg-surface border border-outline-variant/30 p-6 space-y-2 rounded-2xl shadow-xs">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-secondary block">Logged Expenses</span>
              <span className="font-serif text-3xl font-semibold text-on-tertiary-container">₹{totalSpent.toLocaleString()}</span>
            </div>
            <div className="bg-primary text-on-primary border border-outline-variant/30 p-6 space-y-2 rounded-2xl shadow-xs">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-primary-fixed-dim block">Remaining Allocation</span>
              <span className="font-serif text-3xl font-semibold text-primary-fixed">₹{remaining.toLocaleString()}</span>
            </div>
          </div>

          {errorMsg && (
            <div className="p-4 bg-error-container/40 border border-error/30 text-error rounded-xl text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-base">error</span>
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Add Expense Form */}
          <div className="bg-surface border border-outline-variant/30 p-8 space-y-4 rounded-2xl shadow-xs">
            <h3 className="font-serif text-xl text-primary">Log New Journey Expense for {activeTrip?.destination}</h3>
            <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <input
                type="text"
                required
                placeholder="Expense Description (e.g. Estate Tour)"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="px-4 py-3 border border-outline-variant/50 rounded-xl bg-background text-xs text-primary focus:outline-none focus:border-primary"
              />
              <input
                type="number"
                required
                placeholder="Amount in ₹"
                value={amt}
                onChange={(e) => setAmt(e.target.value)}
                className="px-4 py-3 border border-outline-variant/50 rounded-xl bg-background text-xs font-serif text-primary focus:outline-none focus:border-primary"
              />
              <select
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                className="px-4 py-3 border border-outline-variant/50 rounded-xl bg-background text-xs text-primary focus:outline-none focus:border-primary"
              >
                {['Hotel', 'Food', 'Transport', 'Activities', 'Shopping', 'Other'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <button 
                type="submit" 
                className="bg-primary text-on-primary border border-outline-variant/30 text-xs font-semibold uppercase tracking-widest py-3 rounded-xl hover:bg-primary-container transition-colors shadow-xs"
              >
                Record Expense
              </button>
            </form>
          </div>

          {/* Expense History Table */}
          <div className="bg-surface border border-outline-variant/30 p-8 space-y-4 rounded-2xl shadow-xs">
            <div className="flex justify-between items-center pb-2 border-b border-outline-variant/20">
              <h3 className="font-serif text-xl text-primary">Transaction History</h3>
              <span className="text-xs text-secondary font-semibold">Total Logs ({expenses.length})</span>
            </div>

            {expenses.length === 0 ? (
              <p className="text-xs text-on-surface-variant text-center py-6">No expenses logged yet for this trip.</p>
            ) : (
              <div className="space-y-3">
                {expenses.map((e) => (
                  <div key={e._id || e.id} className="flex justify-between items-center p-4 bg-surface-container-low border border-outline-variant/20 rounded-xl text-xs">
                    <div>
                      <span className="font-serif text-sm font-semibold text-primary block">{e.description}</span>
                      <span className="text-[10px] uppercase tracking-wider text-secondary">{e.category} • {e.date}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-serif text-base font-semibold text-primary">₹{e.amount?.toLocaleString()}</span>
                      <button
                        type="button"
                        onClick={() => handleDelete(e._id || e.id)}
                        className="text-error hover:opacity-80 p-1 transition-opacity"
                        title="Delete Expense"
                      >
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};


