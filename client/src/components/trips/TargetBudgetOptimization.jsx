import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { optimizeBudgetApi } from '../../api/trips';

export const TargetBudgetOptimization = ({ trip, onTripUpdated }) => {
  const { token } = useAuth();
  const [targetInput, setTargetInput] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [successInfo, setSuccessInfo] = useState(null);

  const currentCost = trip?.budgetBreakdown?.estimatedCost || trip?.budget || 0;

  const handleOptimize = async (e) => {
    e?.preventDefault();
    setErrorMsg(null);
    setSuccessInfo(null);

    // Validation 1: Empty input
    if (!targetInput || targetInput.trim() === '') {
      setErrorMsg('Please enter a target budget amount.');
      return;
    }

    const targetNum = Number(targetInput);

    // Validation 2: Invalid number / zero / negative
    if (isNaN(targetNum) || targetNum <= 0) {
      setErrorMsg('Please enter a valid positive target budget amount.');
      return;
    }

    // Validation 3: Target higher than or equal to current cost
    if (targetNum >= currentCost) {
      setErrorMsg('Your target budget is already higher than or equal to the current estimated cost. Your existing plan already fits within your target.');
      return;
    }

    // Validation 4: Unrealistically low budget
    const minThreshold = Math.max(3000, (trip.durationDays || 3) * 500 * (trip.travelersCount || 1));
    if (targetNum < minThreshold) {
      setErrorMsg(`This budget (₹${targetNum.toLocaleString()}) is too low for the selected destination (${trip.destination}) and travel dates. Please increase your target budget.`);
      return;
    }

    setIsOptimizing(true);

    const res = await optimizeBudgetApi(trip._id, targetNum, token);

    setIsOptimizing(false);

    if (res.success && res.data?.trip) {
      const prevCost = res.data.previousCost || currentCost;
      const newCost = res.data.newCost || targetNum;
      const savings = res.data.savings || (prevCost - newCost);

      setSuccessInfo({
        previousCost: prevCost,
        newCost: newCost,
        savings: savings,
        categories: res.data.trip.budgetBreakdown?.categories
      });

      if (onTripUpdated) {
        onTripUpdated(res.data.trip);
      }
    } else {
      setErrorMsg(res.error || 'Failed to optimize budget. Please try again.');
    }
  };

  const presetOptions = [
    Math.round(currentCost * 0.85),
    Math.round(currentCost * 0.70),
    Math.round(currentCost * 0.55)
  ].filter(val => val > 3000);

  return (
    <div className="bg-white border border-primary/20 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-surface-variant">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-secondary uppercase tracking-wider mb-1">
            <span className="material-symbols-outlined text-base">adjust</span>
            <span>Target Budget Optimization</span>
          </div>
          <h3 className="font-serif text-xl sm:text-2xl text-primary font-bold">
            Optimize Plan to Fit Your Budget
          </h3>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Backend deterministic optimization — no extra AI requests consumed.
          </p>
        </div>
        
        <div className="bg-surface-container-low px-4 py-3 rounded-xl border border-outline-variant/30 text-right shrink-0">
          <span className="text-[11px] text-outline block">Current Estimated Cost</span>
          <span className="font-serif text-xl font-bold text-primary">₹{currentCost.toLocaleString()}</span>
        </div>
      </div>

      {/* Preset Quick-Buttons */}
      {presetOptions.length > 0 && (
        <div className="space-y-2">
          <span className="text-xs font-bold text-primary block">Quick Target Options:</span>
          <div className="flex flex-wrap gap-2">
            {presetOptions.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setTargetInput(amt.toString());
                  setErrorMsg(null);
                }}
                className={`px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition ${
                  targetInput === amt.toString()
                    ? 'border-primary bg-primary text-on-primary font-bold'
                    : 'border-outline-variant/40 text-secondary hover:border-primary/50 bg-surface-container-low'
                }`}
              >
                ₹{amt.toLocaleString()}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Form Input Module */}
      <form onSubmit={handleOptimize} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-primary mb-2">Set Your Target Budget (₹)</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-serif text-lg text-secondary font-bold">₹</span>
              <input
                type="number"
                step="500"
                value={targetInput}
                onChange={(e) => {
                  setTargetInput(e.target.value);
                  setErrorMsg(null);
                }}
                placeholder="e.g. 20000"
                className="w-full h-12 pl-10 pr-4 rounded-xl border border-outline-variant/50 bg-background text-base font-bold text-primary focus:outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit"
              disabled={isOptimizing}
              className={`px-6 h-12 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition shadow-sm ${
                isOptimizing
                  ? 'bg-secondary/40 text-white cursor-not-allowed'
                  : 'bg-primary text-on-primary hover:bg-primary-container'
              }`}
            >
              {isOptimizing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Optimizing your trip...</span>
                </>
              ) : (
                <>
                  <span>Optimize Plan to My Budget</span>
                  <span className="material-symbols-outlined text-base">bolt</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Error Message Alert */}
      {errorMsg && (
        <div className="p-4 bg-error-container/30 border border-error/40 text-error rounded-xl text-xs font-sans flex items-start gap-2.5">
          <span className="material-symbols-outlined text-base shrink-0 mt-0.5">error</span>
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Success Details Box */}
      {successInfo && (
        <div className="p-5 bg-emerald-50 border border-emerald-200 rounded-xl space-y-3 font-sans text-emerald-950">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm border-b border-emerald-200/60 pb-2">
            <span className="material-symbols-outlined text-base text-emerald-600">check_circle</span>
            <span>✓ Trip optimized successfully</span>
          </div>
          
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="p-2.5 bg-white rounded-lg border border-emerald-100">
              <span className="text-emerald-700/70 block text-[10px]">Previous Cost</span>
              <span className="font-bold text-emerald-950 text-sm line-through">₹{successInfo.previousCost?.toLocaleString()}</span>
            </div>
            <div className="p-2.5 bg-white rounded-lg border border-emerald-100">
              <span className="text-emerald-700/70 block text-[10px]">New Cost</span>
              <span className="font-bold text-emerald-700 text-sm">₹{successInfo.newCost?.toLocaleString()}</span>
            </div>
            <div className="p-2.5 bg-emerald-100/60 rounded-lg border border-emerald-200">
              <span className="text-emerald-800 block text-[10px]">You Save</span>
              <span className="font-bold text-emerald-800 text-sm">₹{successInfo.savings?.toLocaleString()}</span>
            </div>
          </div>

          {successInfo.categories && (
            <div className="pt-2">
              <span className="text-[11px] font-bold text-emerald-900 block mb-1">Updated Category Cost Breakdown:</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="bg-white/80 p-2 rounded border border-emerald-100">
                  <span className="text-emerald-800/80 block">Hotel:</span>
                  <span className="font-bold">₹{successInfo.categories.hotel?.toLocaleString()}</span>
                </div>
                <div className="bg-white/80 p-2 rounded border border-emerald-100">
                  <span className="text-emerald-800/80 block">Transport:</span>
                  <span className="font-bold">₹{successInfo.categories.transportation?.toLocaleString()}</span>
                </div>
                <div className="bg-white/80 p-2 rounded border border-emerald-100">
                  <span className="text-emerald-800/80 block">Food:</span>
                  <span className="font-bold">₹{successInfo.categories.food?.toLocaleString()}</span>
                </div>
                <div className="bg-white/80 p-2 rounded border border-emerald-100">
                  <span className="text-emerald-800/80 block">Activities:</span>
                  <span className="font-bold">₹{successInfo.categories.activities?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
