import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchTripByIdApi, regenerateDayApi, optimizeBudgetApi } from '../../api/trips';
import { fetchExpensesApi, addExpenseApi, deleteExpenseApi } from '../../api/expenses';
import { TripHeaderBanner } from '../../components/trips/TripHeaderBanner';
import { ItineraryTimeline } from '../../components/trips/ItineraryTimeline';
import { SmartImage } from '../../components/common/SmartImage';
import { TripPrintDocument } from '../../components/trips/TripPrintDocument';
import { PlaceDetailsModal } from '../../components/common/PlaceDetailsModal';
import { PlanSelectorCards } from '../../components/trips/PlanSelectorCards';

export const TripDetails = ({ tripId, onNavigate, onOpenChat }) => {
  const { token } = useAuth();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('summary');
  const [packing, setPacking] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [newExp, setNewExp] = useState({ description: '', amount: '', category: 'Food' });
  const [actionMsg, setActionMsg] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);

  useEffect(() => {
    const loadTripData = async () => {
      if (tripId && token) {
        const res = await fetchTripByIdApi(tripId, token);
        if (res.success) {
          setTrip(res.data.trip);
          setPacking(res.data.trip.packingList || []);
        }

        const expRes = await fetchExpensesApi(tripId, token);
        if (expRes.success) {
          setExpenses(expRes.data.expenses);
        }
      }
      setLoading(false);
    };

    loadTripData();
  }, [tripId, token]);

  if (loading) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-4 border-secondary border-t-transparent rounded-full animate-spin mb-2" />
        <p className="text-xs text-on-surface-variant">Loading your trip...</p>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-surface-container-high max-w-lg mx-auto">
        <p className="text-sm font-semibold text-primary mb-2">Trip not found</p>
        <button onClick={() => onNavigate('dashboard')} className="text-xs text-secondary font-bold hover:underline">
          Return to Dashboard
        </button>
      </div>
    );
  }

  // Handle Packing List Checkbox Toggle
  const togglePackingItem = (catIdx, itemIdx) => {
    setPacking((prev) => {
      const updated = [...prev];
      updated[catIdx].items[itemIdx].checked = !updated[catIdx].items[itemIdx].checked;
      return updated;
    });
  };

  // Handle Regenerate Day
  const handleRegenerateDay = async (dayNum) => {
    setActionMsg(`Regenerating Day ${dayNum}...`);
    const res = await regenerateDayApi(trip._id, dayNum, 'Make it cheaper and slow down', token);
    if (res.success) {
      setTrip(res.data.trip);
      setActionMsg(`Day ${dayNum} updated successfully.`);
      setTimeout(() => setActionMsg(null), 3000);
    }
  };

  // Handle Budget Optimization
  const handleOptimizeBudget = async () => {
    setActionMsg('Finding cheaper hotel & transport options...');
    const res = await optimizeBudgetApi(trip._id, token);
    if (res.success) {
      setTrip(res.data.trip);
      setActionMsg('Budget optimized!');
      setTimeout(() => setActionMsg(null), 3000);
    }
  };

  // Handle Add Expense
  const handleAddExpense = async (e) => {
    e.preventDefault();
    if (!newExp.amount || !newExp.description) return;
    const res = await addExpenseApi({ tripId: trip._id, ...newExp }, token);
    if (res.success) {
      setExpenses((prev) => [res.data.expense, ...prev]);
      setNewExp({ description: '', amount: '', category: 'Food' });
    }
  };

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="space-y-6">
      
      {/* Complete Multi-Page PDF & Download View */}
      <TripPrintDocument trip={trip} expenses={expenses} />

      {/* Interactive On-Screen Tab View */}
      <div className="no-print space-y-6">
        <TripHeaderBanner trip={trip} onOpenChat={onOpenChat} />

        {actionMsg && (
          <div className="p-3 bg-secondary-fixed/40 border border-secondary-fixed text-on-secondary-fixed text-xs font-semibold rounded-xl animate-pulse">
            {actionMsg}
          </div>
        )}

        {/* Tabs Bar */}
        <div className="flex overflow-x-auto gap-2 border-b border-surface-variant pb-2 text-xs font-semibold no-scrollbar">
        {[
          { id: 'summary', label: 'Trip Summary', icon: 'space_dashboard' },
          { id: 'transportation', label: 'Transportation', icon: 'train' },
          { id: 'hotels', label: 'Hotels', icon: 'hotel' },
          { id: 'restaurants', label: 'Restaurants', icon: 'restaurant' },
          { id: 'places', label: 'Must-See Places', icon: 'location_on' },
          { id: 'gems', label: 'Hidden Gems', icon: 'diamond' },
          { id: 'itinerary', label: 'Day-by-Day Plan', icon: 'event' },
          { id: 'budget', label: 'Budget', icon: 'payments' },
          { id: 'weather', label: 'Weather', icon: 'partly_cloudy_day' },
          { id: 'packing', label: 'Packing List', icon: 'checklist' },
          { id: 'expenses', label: 'Expenses', icon: 'account_balance_wallet' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl flex items-center gap-1.5 shrink-0 transition ${
              activeTab === tab.id
                ? 'bg-secondary text-white shadow-sm'
                : 'bg-white text-on-surface-variant border border-surface-container-high hover:bg-surface-container-low'
            }`}
          >
            <span className="material-symbols-outlined text-base">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB CONTENT: SUMMARY */}
      {activeTab === 'summary' && (
        <div className="space-y-6">
          {/* Three-Tier Plan Selection Cards */}
          <PlanSelectorCards trip={trip} onTripUpdated={(updatedTrip) => setTrip(updatedTrip)} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-white border border-surface-container-high rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-base text-primary">Overview & Strategy</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">{trip.summary}</p>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-surface-container-low text-xs">
                  <span className="text-outline block">Estimated Budget</span>
                  <span className="font-bold text-primary">₹{trip.budget?.toLocaleString()}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low text-xs">
                  <span className="text-outline block">Transport</span>
                  <span className="font-bold text-primary">{trip.transportPreference}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low text-xs">
                  <span className="text-outline block">Hotel Tier</span>
                  <span className="font-bold text-primary">{trip.hotelPreference}</span>
                </div>
              </div>
            </div>

            <div className="bg-white border border-surface-container-high rounded-2xl p-6 space-y-4">
              <h3 className="font-bold text-base text-primary">Quick Navigation</h3>
              <div className="space-y-2 text-xs">
                <button onClick={() => setActiveTab('itinerary')} className="w-full text-left p-3 rounded-xl bg-secondary/5 text-secondary font-semibold flex justify-between">
                  <span>View {trip.durationDays} Days Timeline</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <button onClick={() => setActiveTab('budget')} className="w-full text-left p-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary font-semibold flex justify-between">
                  <span>Budget Breakdown & Optimization</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <button onClick={() => setActiveTab('hotels')} className="w-full text-left p-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary font-semibold flex justify-between">
                  <span>View Hotel Stays</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: TRANSPORTATION (Section 26 Spec) */}
      {activeTab === 'transportation' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {trip.transportOptions?.map((opt, idx) => (
            <div key={idx} className={`bg-white border rounded-2xl p-6 space-y-3 relative ${opt.isBest ? 'border-secondary shadow-md' : 'border-surface-container-high'}`}>
              {opt.isBest && (
                <span className="absolute top-4 right-4 bg-secondary text-white text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full">
                  Best Option
                </span>
              )}
              <h4 className="font-bold text-base text-primary">{opt.type}</h4>
              <p className="text-lg font-bold text-secondary">₹{opt.price?.toLocaleString()}</p>
              <div className="text-xs text-on-surface-variant space-y-1">
                <p><strong>Duration:</strong> {opt.duration}</p>
                <p><strong>Departure:</strong> {opt.departure}</p>
                <p><strong>Arrival:</strong> {opt.arrival}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: HOTELS */}
      {activeTab === 'hotels' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {trip.hotels?.map((h, idx) => {
            const img = h.imageUrl || h.image;
            return (
              <div 
                key={idx} 
                onClick={() => setSelectedPlace({ ...h, category: 'Hotel Stay' })}
                className="bg-white border border-surface-container-high rounded-2xl overflow-hidden shadow-sm flex flex-col cursor-pointer hover:border-primary transition-all group"
              >
                <SmartImage src={img} alt={h.name} category="hotel" destination={trip.destination} className="h-44 w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-bold text-base text-primary group-hover:text-secondary transition-colors">{h.name}</h4>
                      {h.rating && (
                        <span className="text-xs font-bold text-amber-600 flex items-center gap-0.5">
                          <span className="material-symbols-outlined text-sm">star</span> {h.rating}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-on-surface-variant">{h.location || h.address} • {h.distance}</p>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-surface-variant">
                    <div>
                      <span className="text-xs text-outline block">Price per night</span>
                      <span className="font-bold text-sm text-primary">₹{h.pricePerNight?.toLocaleString()}</span>
                    </div>
                    <button className="px-4 py-1.5 bg-secondary text-white text-xs font-semibold rounded-xl flex items-center gap-1">
                      <span>View Details</span>
                      <span className="material-symbols-outlined text-xs">info</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB CONTENT: RESTAURANTS */}
      {activeTab === 'restaurants' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {trip.restaurants?.map((r, idx) => {
            const img = r.imageUrl || r.image;
            return (
              <div 
                key={idx} 
                onClick={() => setSelectedPlace({ ...r, category: r.category || 'Dining' })}
                className="bg-white border border-surface-container-high rounded-2xl p-5 flex gap-4 items-center cursor-pointer hover:border-primary transition-all group"
              >
                <SmartImage src={img} alt={r.name} category="restaurant" destination={trip.destination} className="w-24 h-24 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform duration-500" />
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">{r.category || 'Dining'}</span>
                  <h4 className="font-bold text-sm text-primary group-hover:text-secondary transition-colors">{r.name}</h4>
                  <p className="text-xs text-on-surface-variant">{r.cuisine} • {r.priceRange}</p>
                  <p className="text-[11px] text-outline">{r.openingHours}</p>
                  <span className="text-[11px] text-primary font-semibold flex items-center gap-0.5 mt-1">
                    View Details <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB CONTENT: MUST-SEE PLACES */}
      {activeTab === 'places' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {trip.places?.map((p, idx) => {
            const img = p.imageUrl || p.image;
            return (
              <div 
                key={idx} 
                onClick={() => setSelectedPlace(p)}
                className="bg-white border border-surface-container-high rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between cursor-pointer hover:border-primary transition-all group"
              >
                <div>
                  <div className="relative">
                    <SmartImage src={img} alt={p.name} category="place" destination={trip.destination} className="h-44 w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5 space-y-2">
                    <h4 className="font-bold text-base text-primary group-hover:text-secondary transition-colors">{p.name}</h4>
                    <p className="text-xs text-on-surface-variant line-clamp-2">{p.description}</p>
                  </div>
                </div>
                <div className="px-5 pb-4 flex justify-between items-center text-xs text-outline pt-2 border-t border-surface-variant/50">
                  <span>Entry: ₹{p.entryFee}</span>
                  <span className="font-semibold text-primary flex items-center gap-0.5">
                    View Place Details <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB CONTENT: HIDDEN GEMS */}
      {activeTab === 'gems' && (
        <div className="grid grid-cols-1 gap-6">
          {trip.hiddenGems?.map((g, idx) => {
            const img = g.imageUrl || g.image;
            return (
              <div 
                key={idx} 
                onClick={() => setSelectedPlace(g)}
                className="bg-white border border-secondary/30 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-center cursor-pointer hover:border-primary transition-all group"
              >
                <SmartImage src={img} alt={g.name} category="place" destination={trip.destination} className="w-full sm:w-48 h-36 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform duration-500" />
                <div className="space-y-2 flex-1">
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    Places tourists often miss
                  </span>
                  <h4 className="font-bold text-lg text-primary group-hover:text-secondary transition-colors">{g.name}</h4>
                  <p className="text-xs text-on-surface-variant">{g.description}</p>
                  <p className="text-xs font-semibold text-secondary">Why special: {g.whySpecial}</p>
                  <button className="px-4 py-1.5 bg-primary text-on-primary text-xs font-semibold rounded-xl flex items-center gap-1 mt-2">
                    <span>View Place Details</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB CONTENT: DAY-BY-DAY ITINERARY */}
      {activeTab === 'itinerary' && (
        <ItineraryTimeline itinerary={trip.itinerary} onRegenerateDay={handleRegenerateDay} />
      )}

      {/* TAB CONTENT: BUDGET */}
      {activeTab === 'budget' && (
        <div className="space-y-6">
          <PlanSelectorCards trip={trip} onTripUpdated={(updatedTrip) => setTrip(updatedTrip)} />

          <div className="bg-white border border-surface-container-high rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-base text-primary">Current Budget Breakdown</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 bg-surface-container-low rounded-xl">
                <span className="text-xs text-outline block">Hotel Stay</span>
                <span className="font-bold text-sm text-primary">₹{trip.budgetBreakdown?.categories?.hotel?.toLocaleString()}</span>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl">
                <span className="text-xs text-outline block">Food & Dining</span>
                <span className="font-bold text-sm text-primary">₹{trip.budgetBreakdown?.categories?.food?.toLocaleString()}</span>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl">
                <span className="text-xs text-outline block">Transportation</span>
                <span className="font-bold text-sm text-primary">₹{trip.budgetBreakdown?.categories?.transportation?.toLocaleString()}</span>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl">
                <span className="text-xs text-outline block">Activities</span>
                <span className="font-bold text-sm text-primary">₹{trip.budgetBreakdown?.categories?.activities?.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: WEATHER (Section 35 Spec) */}
      {activeTab === 'weather' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {trip.weatherForecast?.map((w, idx) => (
            <div key={idx} className="bg-white border border-surface-container-high rounded-2xl p-5 text-center space-y-2">
              <span className="text-xs font-bold text-secondary uppercase block">{w.day} ({w.date})</span>
              <span className="material-symbols-outlined text-4xl text-amber-500">{w.icon || 'wb_sunny'}</span>
              <p className="text-xl font-bold text-primary">{w.tempHigh}° / {w.tempLow}°C</p>
              <p className="text-xs font-semibold text-on-surface">{w.condition}</p>
              <p className="text-[11px] text-on-surface-variant bg-surface-container-low p-2 rounded-lg">{w.advisory}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: PACKING LIST (Section 37 Spec) */}
      {activeTab === 'packing' && (
        <div className="bg-white border border-surface-container-high rounded-2xl p-6 space-y-6">
          <h3 className="font-bold text-base text-primary">Don't forget these.</h3>
          <div className="space-y-6">
            {packing.map((cat, cIdx) => (
              <div key={cIdx} className="space-y-2">
                <h4 className="font-bold text-sm text-secondary uppercase tracking-wider">{cat.category}</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cat.items?.map((item, iIdx) => (
                    <label key={iIdx} className="flex items-center gap-3 p-3 rounded-xl bg-surface-container-low hover:bg-surface-container cursor-pointer transition">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => togglePackingItem(cIdx, iIdx)}
                        className="w-4 h-4 rounded text-secondary focus:ring-secondary"
                      />
                      <span className={`text-xs font-medium ${item.checked ? 'line-through text-outline' : 'text-primary'}`}>{item.name}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: EXPENSES (Section 38 Spec) */}
      {activeTab === 'expenses' && (
        <div className="space-y-6">
          <div className="bg-white border border-surface-container-high rounded-2xl p-6 space-y-4">
            <h3 className="font-bold text-base text-primary">Add New Expense</h3>
            <form onSubmit={handleAddExpense} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                type="text"
                required
                placeholder="Description (e.g. Dinner)"
                value={newExp.description}
                onChange={(e) => setNewExp({ ...newExp, description: e.target.value })}
                className="px-4 py-2 rounded-xl border border-outline-variant text-xs"
              />
              <input
                type="number"
                required
                placeholder="Amount (₹)"
                value={newExp.amount}
                onChange={(e) => setNewExp({ ...newExp, amount: e.target.value })}
                className="px-4 py-2 rounded-xl border border-outline-variant text-xs"
              />
              <select
                value={newExp.category}
                onChange={(e) => setNewExp({ ...newExp, category: e.target.value })}
                className="px-4 py-2 rounded-xl border border-outline-variant text-xs"
              >
                {['Hotel', 'Food', 'Transport', 'Activities', 'Shopping', 'Other'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <button type="submit" className="bg-secondary text-white font-semibold text-xs py-2 rounded-xl hover:bg-secondary/90 transition">
                Add Expense
              </button>
            </form>
          </div>

          <div className="bg-white border border-surface-container-high rounded-2xl p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-surface-variant">
              <h3 className="font-bold text-base text-primary">Logged Expenses</h3>
              <span className="text-xs font-bold text-secondary">Total Spent: ₹{totalSpent.toLocaleString()}</span>
            </div>
            {expenses.length === 0 ? (
              <p className="text-xs text-on-surface-variant text-center py-4">No expenses logged yet.</p>
            ) : (
              <div className="space-y-2">
                {expenses.map((e) => (
                  <div key={e._id} className="flex justify-between items-center p-3 rounded-xl bg-surface-container-low text-xs">
                    <div>
                      <span className="font-bold text-primary block">{e.description}</span>
                      <span className="text-[10px] text-outline">{e.category} • {e.date}</span>
                    </div>
                    <span className="font-bold text-rose-600">₹{e.amount?.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      </div>

      {/* Place Details Modal Popup */}
      <PlaceDetailsModal 
        place={selectedPlace} 
        destination={trip.destination} 
        onClose={() => setSelectedPlace(null)} 
        onOpenChat={onOpenChat} 
      />
    </div>
  );
};
