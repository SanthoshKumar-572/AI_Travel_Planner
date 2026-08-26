import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { selectPlanApi } from '../../api/trips';

export const PlanSelectorCards = ({ trip, onTripUpdated }) => {
  const { token } = useAuth();
  const [isUpdating, setIsUpdating] = useState(false);
  const [activeNotice, setActiveNotice] = useState(null);

  const selectedPlan = trip?.selectedPlan || 'average';
  const plans = trip?.plans || {};

  // Base fallback calculation from trip budget or 25000
  const baseBudget = Number(trip?.budget) || Number(trip?.budgetBreakdown?.estimatedCost) || 25000;

  const defaultBestFeatures = [
    'Premium & resort hotel stay',
    'Private AC Cab or Express Transport',
    'Top-rated dining & cafes',
    'Full sightseeing & experiences'
  ];

  const defaultAverageFeatures = [
    'Standard & comfortable hotel stay',
    'Standard transport options',
    'Essential sightseeing & dining',
    'Balanced travel pace'
  ];

  const defaultBudgetFeatures = [
    'Affordable & cozy hotel stay',
    'Economical transport (Train / Bus)',
    'Local food & budget dining',
    'Focus on free viewpoints & nature'
  ];

  // Helper to resolve cost reliably
  const resolveCost = (planObj, multiplier) => {
    const costCandidates = [
      planObj?.estimatedCost,
      planObj?.cost,
      planObj?.totalCost,
      planObj?.budgetBreakdown?.estimatedCost,
      planObj?.budgetBreakdown?.totalBudget
    ];
    for (const val of costCandidates) {
      if (typeof val === 'number' && !isNaN(val) && val > 0) {
        return val;
      }
      if (typeof val === 'string' && !isNaN(Number(val)) && Number(val) > 0) {
        return Number(val);
      }
    }
    return Math.round(baseBudget * multiplier);
  };

  // Helper to resolve features reliably
  const resolveFeatures = (planObj, defaultList) => {
    if (planObj && Array.isArray(planObj.features) && planObj.features.length > 0) {
      return planObj.features;
    }
    return defaultList;
  };

  const bestPlan = {
    name: plans.best?.name || 'Best Plan',
    tagline: plans.best?.tagline || 'Best comfort & premium experience',
    estimatedCost: resolveCost(plans.best, 1.40),
    features: resolveFeatures(plans.best, defaultBestFeatures),
    budgetBreakdown: plans.best?.budgetBreakdown || {}
  };

  const averagePlan = {
    name: plans.average?.name || 'Average Plan',
    tagline: plans.average?.tagline || 'Best balance of comfort & cost',
    estimatedCost: resolveCost(plans.average, 1.00),
    features: resolveFeatures(plans.average, defaultAverageFeatures),
    budgetBreakdown: plans.average?.budgetBreakdown || {}
  };

  const budgetPlan = {
    name: plans.budget?.name || 'Budget-Friendly Plan',
    tagline: plans.budget?.tagline || 'Save money while enjoying the trip',
    estimatedCost: resolveCost(plans.budget, 0.65),
    features: resolveFeatures(plans.budget, defaultBudgetFeatures),
    budgetBreakdown: plans.budget?.budgetBreakdown || {}
  };

  const handleSelectPlan = async (planKey) => {
    if (planKey === selectedPlan || isUpdating) return;

    setIsUpdating(true);
    setActiveNotice(null);

    const res = await selectPlanApi(trip._id, planKey, token);

    setIsUpdating(false);

    if (res.success && res.data?.trip) {
      const planNames = { best: 'Best Plan', average: 'Average Plan', budget: 'Budget-Friendly Plan' };
      setActiveNotice(`Active plan switched to ${planNames[planKey] || planKey}.`);
      setTimeout(() => setActiveNotice(null), 3500);

      if (onTripUpdated) {
        onTripUpdated(res.data.trip);
      }
    }
  };

  const tierCards = [
    {
      key: 'best',
      icon: 'star',
      title: '⭐ Best Plan',
      tagline: bestPlan.tagline,
      cost: bestPlan.estimatedCost,
      isRecommended: false,
      features: bestPlan.features
    },
    {
      key: 'average',
      icon: 'balance',
      title: '⚖️ Average Plan',
      tagline: averagePlan.tagline,
      cost: averagePlan.estimatedCost,
      isRecommended: true,
      features: averagePlan.features
    },
    {
      key: 'budget',
      icon: 'savings',
      title: '💰 Budget-Friendly Plan',
      tagline: budgetPlan.tagline,
      cost: budgetPlan.estimatedCost,
      isRecommended: false,
      features: budgetPlan.features
    }
  ];

  return (
    <div className="space-y-8 my-4 font-sans">
      
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-3 py-1 rounded-full inline-block">
          One Search • Three Options
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl text-primary font-bold">
          Choose Your Trip Style
        </h2>
        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          Select from 3 dynamically calculated trip styles built from your core itinerary. Switching plans is instant with zero extra AI tokens used.
        </p>
      </div>

      {activeNotice && (
        <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold rounded-xl text-center animate-pulse">
          ✓ {activeNotice}
        </div>
      )}

      {/* 3 Tier Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tierCards.map((tier) => {
          const isActive = selectedPlan === tier.key;

          return (
            <div
              key={tier.key}
              className={`bg-white rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between relative shadow-sm hover:shadow-md ${
                isActive
                  ? 'border-primary ring-2 ring-primary/30 bg-surface-container-low/40 scale-[1.02]'
                  : tier.isRecommended
                  ? 'border-secondary/50'
                  : 'border-outline-variant/40'
              }`}
            >
              {/* Badges */}
              <div className="flex justify-between items-center mb-4">
                {tier.isRecommended ? (
                  <span className="bg-primary text-on-primary text-[11px] uppercase font-bold px-3 py-1 rounded-full shadow-xs">
                    Recommended
                  </span>
                ) : (
                  <span className="text-[11px] font-bold text-outline uppercase tracking-wider">
                    Option
                  </span>
                )}

                {isActive && (
                  <span className="bg-emerald-600 text-white text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">check</span> Active
                  </span>
                )}
              </div>

              {/* Title & Price */}
              <div className="space-y-3 mb-6">
                <h3 className="font-serif text-xl font-bold text-primary">{tier.title}</h3>
                <p className="text-xs text-on-surface-variant min-h-[32px]">{tier.tagline}</p>
                <div className="pt-2">
                  <span className="text-3xl font-serif font-bold text-primary block">
                    ₹{tier.cost.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-outline">Total estimated cost</span>
                </div>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2.5 mb-6 pt-4 border-t border-outline-variant/30 text-xs text-primary">
                {tier.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-600 text-base shrink-0">check_circle</span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => handleSelectPlan(tier.key)}
                disabled={isActive || isUpdating}
                className={`w-full py-3 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
                  isActive
                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold cursor-default'
                    : 'bg-primary text-on-primary hover:bg-primary-container shadow-sm'
                }`}
              >
                {isActive ? (
                  <>
                    <span className="material-symbols-outlined text-base">check_circle</span>
                    <span>Selected Plan</span>
                  </>
                ) : (
                  <>
                    <span>Choose {tier.title.split(' ')[1]} Plan</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

