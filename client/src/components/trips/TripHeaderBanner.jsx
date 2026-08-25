import React from 'react';

export const TripHeaderBanner = ({ trip, onOpenChat }) => {
  const currentDateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-4">
      {/* 1. PRINT HEADER SECTION: Company Branding */}
      <div className="hidden print:block border-b-2 border-secondary pb-4 mb-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-secondary text-white rounded-xl flex items-center justify-center font-bold text-xl">
              T
            </div>
            <div>
              <h1 className="text-2xl font-bold text-primary tracking-tight">TripWise AI</h1>
              <p className="text-[11px] text-on-surface-variant">Smart AI Travel Planner & Personalized Itinerary</p>
            </div>
          </div>
          <div className="text-right text-xs text-on-surface-variant">
            <span className="font-bold text-primary block">OFFICIAL TRAVEL PLAN</span>
            <span>Generated: {currentDateStr}</span>
            <span className="block text-secondary font-medium">www.tripwise.ai</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER & ACTION BAR */}
      <div className="bg-white border border-surface-container-high rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-secondary mb-1">
            <span>{trip.durationDays} Days · {trip.durationNights} Nights</span>
            <span>•</span>
            <span>{trip.travelersCount} Travelers ({trip.travelerType})</span>
            <span>•</span>
            <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-bold">
              {trip.selectedPlan === 'best' ? '⭐ Best Plan' : trip.selectedPlan === 'budget' ? '💰 Budget Plan' : '⚖️ Average Plan (Recommended)'} • ₹{trip.budget?.toLocaleString()}
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-primary mb-2">
            {trip.fromLocation} → {trip.destination}
          </h1>
          <p className="text-xs text-on-surface-variant max-w-2xl">{trip.summary}</p>
        </div>

        <div className="flex flex-wrap gap-2 no-print">
          <button 
            onClick={() => onOpenChat && onOpenChat(trip)}
            className="px-4 py-2 bg-secondary text-white rounded-xl text-xs font-semibold hover:bg-secondary/90 transition shadow-sm flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">smart_toy</span>
            <span>Ask AI</span>
          </button>

          <button 
            onClick={() => window.print()}
            className="px-4 py-2 border border-outline-variant bg-white text-primary rounded-xl text-xs font-semibold hover:bg-surface-container-low transition flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span>Download Plan</span>
          </button>
        </div>
      </div>

      {/* 3. PRINT MIDDLE LAYER: Main Idea & Executive Summary */}
      <div className="hidden print:block bg-surface-container-low border border-surface-container-high rounded-2xl p-6 space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-surface-variant">
          <h2 className="font-bold text-base text-primary uppercase tracking-wider text-xs">
            Trip Main Idea & Key Parameters
          </h2>
          <span className="text-xs font-bold text-secondary">
            Estimated Budget: ₹{trip.budget?.toLocaleString()}
          </span>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          {trip.summary}
        </p>
        <div className="grid grid-cols-4 gap-4 text-xs pt-2 border-t border-surface-variant">
          <div>
            <span className="text-outline block">Origin → Destination</span>
            <strong className="text-primary">{trip.fromLocation} → {trip.destination}</strong>
          </div>
          <div>
            <span className="text-outline block">Travelers & Type</span>
            <strong className="text-primary">{trip.travelersCount} ({trip.travelerType})</strong>
          </div>
          <div>
            <span className="text-outline block">Transport & Stay</span>
            <strong className="text-primary">{trip.transportPreference} • {trip.hotelPreference}</strong>
          </div>
          <div>
            <span className="text-outline block">Food & Pace</span>
            <strong className="text-primary">{trip.foodPreference} • {trip.travelPace}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
