import React, { useEffect, useState } from 'react';
import { fetchSharedTripApi } from '../../api/trips';

export const SharedTrip = ({ shareToken, onNavigate }) => {
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSharedTrip = async () => {
      if (shareToken) {
        const res = await fetchSharedTripApi(shareToken);
        if (res.success) {
          setTrip(res.data.trip);
        }
      }
      setLoading(false);
    };
    loadSharedTrip();
  }, [shareToken]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin mb-2" />
        <p className="text-xs text-on-surface-variant">Loading shared trip...</p>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
        <div className="bg-white p-8 rounded-2xl border border-surface-container-high text-center max-w-md">
          <p className="text-sm font-bold text-primary mb-2">Shared trip not found</p>
          <p className="text-xs text-on-surface-variant mb-4">This link may be invalid or expired.</p>
          <button onClick={() => onNavigate('landing')} className="px-4 py-2 bg-secondary text-white text-xs font-semibold rounded-xl">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8 max-w-[1280px] mx-auto space-y-6 font-body-md">
      {/* Brand Header */}
      <div className="flex justify-between items-center bg-white border border-surface-container-high rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
          <span className="material-symbols-outlined text-secondary text-[28px]">explore</span>
          <span className="font-bold text-xl text-primary">TripWise AI</span>
        </div>
        <span className="px-3 py-1 bg-secondary-fixed/50 text-on-secondary-fixed text-xs font-semibold rounded-full border border-secondary-fixed-dim">
          Shared Trip
        </span>
      </div>

      {/* Main Banner */}
      <div className="bg-white border border-surface-container-high rounded-2xl p-6 md:p-8 space-y-3">
        <h1 className="text-2xl md:text-4xl font-bold text-primary">
          {trip.fromLocation} → {trip.destination}
        </h1>
        <p className="text-xs text-on-surface-variant font-medium">
          {trip.durationDays} Days / {trip.durationNights} Nights • {trip.travelerType} • ₹{trip.budget?.toLocaleString()}
        </p>
        <p className="text-xs text-on-surface-variant pt-2 leading-relaxed">{trip.summary}</p>
      </div>

      {/* Itinerary Overview */}
      <div className="bg-white border border-surface-container-high rounded-2xl p-6 space-y-6">
        <h2 className="text-lg font-bold text-primary">Day-by-Day Itinerary</h2>
        <div className="space-y-6">
          {trip.itinerary?.map((day) => (
            <div key={day.dayNumber} className="space-y-3 pb-4 border-b border-surface-variant last:border-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-secondary">DAY {day.dayNumber}:</span>
                <h3 className="font-bold text-sm text-primary">{day.title}</h3>
              </div>
              <div className="space-y-2 pl-4 border-l-2 border-secondary/30">
                {day.activities?.map((act, aIdx) => (
                  <div key={aIdx} className="text-xs">
                    <span className="font-bold text-secondary">{act.time}</span> — <strong className="text-primary">{act.title}</strong>
                    <p className="text-on-surface-variant">{act.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
