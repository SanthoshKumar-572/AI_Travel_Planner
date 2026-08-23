import React from 'react';
import { SmartImage } from '../common/SmartImage';

export const TripPrintDocument = ({ trip, expenses = [] }) => {
  if (!trip) return null;

  const currentDateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="hidden print:block space-y-8 font-sans text-slate-800 text-xs">
      
      {/* PAGE 1: EXECUTIVE COVER & HEADER */}
      <div className="page-break-after">
        {/* Company Header */}
        <div className="border-b-2 border-slate-900 pb-4 mb-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 text-white font-bold text-xl flex items-center justify-center rounded-xl">
              T
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">TripWise AI</h1>
              <p className="text-[11px] text-slate-600 font-medium">Smart AI Travel Planner & Intelligent Itineraries</p>
            </div>
          </div>
          <div className="text-right text-[11px]">
            <span className="font-bold text-slate-900 block uppercase tracking-wider">Official Travel Document</span>
            <span className="text-slate-600">Issued: {currentDateStr}</span>
            <span className="block text-emerald-700 font-semibold">www.tripwise.ai</span>
          </div>
        </div>

        {/* Executive Summary Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mb-6 space-y-4">
          <div className="flex justify-between items-start border-b border-slate-200 pb-3">
            <div>
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest block mb-1">
                Executive Trip Overview
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {trip.fromLocation} → {trip.destination}
              </h2>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-500 block uppercase">Total Budget</span>
              <span className="text-lg font-bold text-emerald-700">₹{trip.budget?.toLocaleString()}</span>
            </div>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed font-normal">
            {trip.summary}
          </p>

          <div className="grid grid-cols-4 gap-4 text-xs pt-3 border-t border-slate-200">
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Duration</span>
              <strong className="text-slate-900">{trip.durationDays} Days / {trip.durationNights} Nights</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Travelers</span>
              <strong className="text-slate-900">{trip.travelersCount} ({trip.travelerType})</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Transport</span>
              <strong className="text-slate-900">{trip.transportPreference}</strong>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Hotel Tier</span>
              <strong className="text-slate-900">{trip.hotelPreference}</strong>
            </div>
          </div>
        </div>

        {/* Transportation Logistics Table */}
        <div className="mb-6 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-1 uppercase tracking-wider">
            1. Transportation & Travel Logistics
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {trip.transportOptions?.map((opt, idx) => (
              <div key={idx} className="border border-slate-200 rounded-xl p-4 space-y-1.5 bg-white">
                <div className="flex justify-between items-center">
                  <strong className="text-slate-900 font-bold">{opt.type}</strong>
                  <span className="text-emerald-700 font-bold">₹{opt.price?.toLocaleString()}</span>
                </div>
                <p className="text-slate-600 text-[11px]">Duration: {opt.duration} • Departure: {opt.departure} • Arrival: {opt.arrival}</p>
                <p className="text-slate-500 text-[10px]">Pros: {opt.pros}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PAGE 2: DAY-BY-DAY ITINERARY */}
      <div className="page-break-after pt-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 uppercase tracking-wider">
          2. Complete Day-by-Day Detailed Itinerary
        </h3>
        <div className="space-y-6">
          {trip.itinerary?.map((day, idx) => (
            <div key={idx} className="border border-slate-200 rounded-2xl p-5 space-y-3 bg-white print-break-avoid">
              <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                <h4 className="font-bold text-slate-900 text-sm">
                  Day {day.dayNumber}: {day.title}
                </h4>
                <span className="text-[10px] font-semibold px-2 py-0.5 bg-slate-100 rounded-md text-slate-700">
                  {day.activities?.length || 0} Scheduled Activities
                </span>
              </div>

              <div className="space-y-3">
                {day.activities?.map((act, aIdx) => (
                  <div key={aIdx} className="flex gap-4 items-start border-l-2 border-emerald-600 pl-3">
                    <span className="font-bold text-slate-900 w-16 shrink-0">{act.time}</span>
                    <div className="space-y-0.5 flex-1">
                      <div className="flex justify-between items-center">
                        <strong className="text-slate-900 font-semibold">{act.title}</strong>
                        {act.cost > 0 && (
                          <span className="text-emerald-700 font-semibold text-[11px]">₹{act.cost}</span>
                        )}
                      </div>
                      <p className="text-slate-600 text-[11px]">{act.description}</p>
                      <p className="text-slate-400 text-[10px]">Location: {act.location} • Duration: {act.duration}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PAGE 3: HOTELS & RESTAURANTS */}
      <div className="page-break-after pt-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 uppercase tracking-wider">
          3. Accommodations & Recommended Stays
        </h3>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {trip.hotels?.map((h, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-white flex flex-col justify-between">
              <SmartImage src={h.imageUrl || h.image} alt={h.name} category="hotel" className="h-32 w-full object-cover" />
              <div className="p-4 space-y-1.5">
                <div className="flex justify-between items-center">
                  <strong className="font-bold text-slate-900 text-xs">{h.name}</strong>
                  <span className="text-amber-600 font-bold text-[11px]">★ {h.rating}</span>
                </div>
                <p className="text-slate-600 text-[11px]">{h.location || h.address} • {h.distance}</p>
                <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                  <span className="text-slate-500 text-[10px]">Nightly Rate</span>
                  <strong className="text-emerald-700">₹{h.pricePerNight?.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 uppercase tracking-wider">
          4. Recommended Local Dining & Food Spots
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {trip.restaurants?.map((r, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl p-4 flex gap-3 items-center bg-white">
              <SmartImage src={r.imageUrl || r.image} alt={r.name} category="restaurant" className="w-16 h-16 rounded-lg object-cover shrink-0" />
              <div className="space-y-0.5">
                <span className="text-[9px] font-bold text-emerald-700 uppercase">{r.category || 'Dining'}</span>
                <h4 className="font-bold text-slate-900 text-xs">{r.name}</h4>
                <p className="text-slate-600 text-[10px]">{r.cuisine} • {r.priceRange}</p>
                <p className="text-slate-400 text-[9px]">{r.openingHours}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PAGE 4: PLACES, GEMS & WEATHER */}
      <div className="page-break-after pt-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 uppercase tracking-wider">
          5. Must-See Places & Hidden Gems
        </h3>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {trip.places?.map((p, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
              <SmartImage src={p.imageUrl || p.image} alt={p.name} category="place" className="h-32 w-full object-cover" />
              <div className="p-4 space-y-1">
                <strong className="font-bold text-slate-900 text-xs block">{p.name}</strong>
                <p className="text-slate-600 text-[10px] line-clamp-2">{p.description}</p>
                <div className="flex justify-between items-center pt-2 text-[10px] text-slate-500">
                  <span>Entry: ₹{p.entryFee}</span>
                  <span>Duration: {p.recommendedDuration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 uppercase tracking-wider">
          6. Destination Weather Forecast
        </h3>
        <div className="grid grid-cols-5 gap-2">
          {trip.weatherForecast?.map((w, idx) => (
            <div key={idx} className="border border-slate-200 rounded-xl p-3 text-center bg-white space-y-1">
              <span className="font-bold text-slate-900 text-[11px] block">{w.day}</span>
              <span className="text-[10px] text-slate-500 block">{w.date}</span>
              <p className="font-bold text-slate-900 text-xs">{w.tempHigh}° / {w.tempLow}°</p>
              <span className="text-[9px] text-emerald-700 block font-semibold">{w.condition}</span>
            </div>
          ))}
        </div>
      </div>

      {/* PAGE 5: FINANCIAL BREAKDOWN & CHECKLIST */}
      <div className="pt-4 space-y-6">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 uppercase tracking-wider">
          7. Financial Breakdown & Allocation
        </h3>
        <table className="w-full text-left border-collapse border border-slate-200 text-xs">
          <thead>
            <tr className="bg-slate-100 text-slate-900">
              <th className="p-2.5 border border-slate-200">Expense Category</th>
              <th className="p-2.5 border border-slate-200 text-right">Allocated Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2.5 border border-slate-200">Accommodation & Hotel Stay</td>
              <td className="p-2.5 border border-slate-200 text-right font-bold">₹{trip.budgetBreakdown?.categories?.hotel?.toLocaleString()}</td>
            </tr>
            <tr>
              <td className="p-2.5 border border-slate-200">Food & Local Dining</td>
              <td className="p-2.5 border border-slate-200 text-right font-bold">₹{trip.budgetBreakdown?.categories?.food?.toLocaleString()}</td>
            </tr>
            <tr>
              <td className="p-2.5 border border-slate-200">Transportation & Local Commute</td>
              <td className="p-2.5 border border-slate-200 text-right font-bold">₹{trip.budgetBreakdown?.categories?.transport?.toLocaleString()}</td>
            </tr>
            <tr>
              <td className="p-2.5 border border-slate-200">Activities & Entry Tickets</td>
              <td className="p-2.5 border border-slate-200 text-right font-bold">₹{trip.budgetBreakdown?.categories?.activities?.toLocaleString()}</td>
            </tr>
            <tr className="bg-slate-50 font-bold text-slate-900">
              <td className="p-2.5 border border-slate-200">Total Estimated Cost</td>
              <td className="p-2.5 border border-slate-200 text-right text-emerald-700">₹{trip.budgetBreakdown?.estimatedCost?.toLocaleString()}</td>
            </tr>
          </tbody>
        </table>

        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 uppercase tracking-wider">
          8. Essential Travel Packing Checklist
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {trip.packingList?.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 border border-slate-200 rounded-lg p-2.5 bg-white">
              <div className="w-3.5 h-3.5 border border-slate-400 rounded shrink-0"></div>
              <span className="text-[11px] text-slate-800">{item.name}</span>
            </div>
          ))}
        </div>

        {/* Footer Guarantee */}
        <div className="border-t border-slate-300 pt-4 text-center text-[10px] text-slate-500">
          <p>© 2026 TripWise AI Inc. All rights reserved. Generated with TripWise AI Travel Intelligence Platform.</p>
        </div>
      </div>
    </div>
  );
};
