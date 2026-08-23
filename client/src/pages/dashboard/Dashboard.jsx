import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchMyTripsApi } from '../../api/trips';
import { fetchExpensesApi } from '../../api/expenses';

const getTripImage = (t) => {
  if (!t) return 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800';

  const candidates = [
    t.hotels?.[0]?.imageUrl,
    t.hotels?.[0]?.image,
    t.places?.[0]?.imageUrl,
    t.places?.[0]?.image
  ];

  for (const c of candidates) {
    if (typeof c === 'string' && (c.startsWith('http://') || c.startsWith('https://'))) {
      return c;
    }
  }

  const dest = (t.destination || '').toLowerCase();
  if (dest.includes('munnar')) return 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800';
  if (dest.includes('kerala') || dest.includes('alleppey') || dest.includes('kochi') || dest.includes('karur')) return 'https://images.pexels.com/photos/962464/pexels-photo-962464.jpeg?auto=compress&cs=tinysrgb&w=800';
  if (dest.includes('ooty') || dest.includes('coonoor')) return 'https://images.pexels.com/photos/247599/pexels-photo-247599.jpeg?auto=compress&cs=tinysrgb&w=800';
  if (dest.includes('madurai')) return 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=800';
  if (dest.includes('pondicherry') || dest.includes('chennai')) return 'https://images.pexels.com/photos/10070972/pexels-photo-10070972.jpeg?auto=compress&cs=tinysrgb&w=800';
  if (dest.includes('goa')) return 'https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&w=800';

  return 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800';
};

export const Dashboard = ({ onNavigate, onSelectTrip }) => {
  const { user, token } = useAuth();
  const [trips, setTrips] = useState([]);
  const [spentAmount, setSpentAmount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrips = async () => {
      if (token) {
        const res = await fetchMyTripsApi(token);
        if (res.success && res.data.trips.length > 0) {
          setTrips(res.data.trips);
          const firstTrip = res.data.trips[0];
          const expRes = await fetchExpensesApi(firstTrip._id, token);
          if (expRes.success) {
            setSpentAmount(expRes.data.totalSpent || 0);
          }
        }
      }
      setLoading(false);
    };
    loadTrips();
  }, [token]);

  const upcomingTrip = trips.length > 0 ? trips[0] : null;
  const totalBudget = upcomingTrip?.budget || 0;
  const remainingBudget = Math.max(0, totalBudget - spentAmount);

  return (
    <div className="space-y-8 max-w-6xl mx-auto font-sans text-on-background">
      {/* 1. Hero Greeting Banner */}
      <div className="bg-surface border border-outline-variant/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-sm relative overflow-hidden">
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-surface-container-low p-2 border border-outline-variant/30 flex items-center justify-center shrink-0 shadow-sm">
            <img src="/logo.png" alt="TripWise Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="font-serif text-3xl md:text-4xl text-primary font-bold tracking-tight">
              Welcome back, {user?.name?.split(' ')[0] || 'Santhosh'}!
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant font-sans mt-1">
              Plan your trips, check your expenses, and get instant travel help.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('plan')}
          className="bg-primary text-on-primary font-sans font-semibold text-xs sm:text-sm px-7 py-3.5 rounded-2xl hover:bg-primary-container transition-all shadow-md flex items-center gap-2.5 shrink-0 hover:scale-105 active:scale-95"
        >
          <span className="material-symbols-outlined text-[20px]">add_circle</span>
          <span>+ Plan New Trip</span>
        </button>
      </div>

      {/* 2. Intelligent Travel Tip Card */}
      <div className="bg-surface-container-low border border-outline-variant/40 rounded-2xl p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-[22px]">lightbulb</span>
          </div>
          <div>
            <h3 className="font-sans font-bold text-xs text-secondary uppercase tracking-widest">Travel Tip</h3>
            <p className="text-xs md:text-sm text-primary font-medium mt-0.5 leading-relaxed font-sans">
              {upcomingTrip 
                ? `${upcomingTrip.destination} weather looks pleasant! It's a great time for sightseeing and outdoor exploration.`
                : 'Munnar & Kerala weather looks pleasant! It may be a good time for sightseeing.'}
            </p>
          </div>
        </div>
        <button 
          onClick={() => onNavigate('assistant')}
          className="bg-surface border border-outline-variant/50 text-primary font-sans font-semibold text-xs px-5 py-2.5 rounded-xl hover:bg-primary hover:text-on-primary transition-all shrink-0 shadow-sm flex items-center gap-1.5"
        >
          <span className="material-symbols-outlined text-sm">chat_bubble</span>
          <span>Ask Travel Assistant</span>
        </button>
      </div>

      {/* 3. Quick Actions Grid (4 Simple Clean Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div 
          onClick={() => onNavigate('plan')}
          className="bg-surface border border-outline-variant/30 rounded-2xl p-6 cursor-pointer hover:border-primary hover:shadow-md transition-all group"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
            <span className="material-symbols-outlined text-2xl">add_circle</span>
          </div>
          <h3 className="font-serif text-xl text-primary font-bold mb-1">Plan a Trip</h3>
          <p className="text-xs text-on-surface-variant font-sans">Create your trip plan step-by-step</p>
        </div>

        <div 
          onClick={() => onNavigate('explore')}
          className="bg-surface border border-outline-variant/30 rounded-2xl p-6 cursor-pointer hover:border-primary hover:shadow-md transition-all group"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
            <span className="material-symbols-outlined text-2xl">place</span>
          </div>
          <h3 className="font-serif text-xl text-primary font-bold mb-1">Explore Places</h3>
          <p className="text-xs text-on-surface-variant font-sans">Find places to visit & maps</p>
        </div>

        <div 
          onClick={() => onNavigate('expenses')}
          className="bg-surface border border-outline-variant/30 rounded-2xl p-6 cursor-pointer hover:border-primary hover:shadow-md transition-all group"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
            <span className="material-symbols-outlined text-2xl">payments</span>
          </div>
          <h3 className="font-serif text-xl text-primary font-bold mb-1">My Expenses</h3>
          <p className="text-xs text-on-surface-variant font-sans">Track your travel spending</p>
        </div>

        <div 
          onClick={() => onNavigate('assistant')}
          className="bg-surface border border-outline-variant/30 rounded-2xl p-6 cursor-pointer hover:border-primary hover:shadow-md transition-all group"
        >
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
            <span className="material-symbols-outlined text-2xl">chat_bubble</span>
          </div>
          <h3 className="font-serif text-xl text-primary font-bold mb-1">Travel Assistant</h3>
          <p className="text-xs text-on-surface-variant font-sans">Get live help with your trip</p>
        </div>
      </div>

      {/* 4. Current Active Trip & Expenses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Your Current Trip Card */}
        <div className="lg:col-span-7 bg-surface border border-outline-variant/30 rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="relative h-44 w-full overflow-hidden bg-surface-container-low">
            <img 
              src={getTripImage(upcomingTrip)} 
              alt={upcomingTrip?.destination || 'Trip'} 
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800';
              }}
              className="w-full h-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
            
            <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
              <span className="px-3.5 py-1 bg-surface/90 backdrop-blur-md text-primary font-sans text-xs font-bold rounded-full border border-outline-variant/30">
                Your Current Trip
              </span>
              <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed font-sans text-xs font-semibold rounded-full shadow-sm">
                Confirmed
              </span>
            </div>

            <div className="absolute bottom-4 left-5 right-5 text-on-primary">
              <h3 className="font-serif text-2xl md:text-3xl font-bold">{upcomingTrip?.destination || 'Munnar'} Journey</h3>
              <p className="text-xs text-primary-fixed-dim font-sans mt-0.5">
                From {upcomingTrip?.fromLocation || 'Chennai'} • {upcomingTrip?.startDate || '12 May 2026'} – {upcomingTrip?.endDate || '16 May 2026'}
              </p>
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="grid grid-cols-3 gap-3 font-sans">
              <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/20">
                <span className="text-[10px] text-secondary font-bold uppercase tracking-wider block">Travelers</span>
                <span className="text-xs sm:text-sm font-bold text-primary">{upcomingTrip?.travelersCount || 2} People</span>
              </div>
              <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/20">
                <span className="text-[10px] text-secondary font-bold uppercase tracking-wider block">Transport</span>
                <span className="text-xs sm:text-sm font-bold text-primary">{upcomingTrip?.transportPreference || 'Train'}</span>
              </div>
              <div className="bg-surface-container-low p-3.5 rounded-xl border border-outline-variant/20">
                <span className="text-[10px] text-secondary font-bold uppercase tracking-wider block">Duration</span>
                <span className="text-xs sm:text-sm font-bold text-primary">{upcomingTrip?.durationDays || 5} Days</span>
              </div>
            </div>

            <button
              onClick={() => upcomingTrip ? onSelectTrip(upcomingTrip._id) : onNavigate('plan')}
              className="w-full bg-primary text-on-primary font-sans font-semibold text-xs sm:text-sm py-3.5 rounded-xl hover:bg-primary-container transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <span>View Trip Plan</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* My Expenses Summary Card */}
        <div className="lg:col-span-5 bg-surface border border-outline-variant/30 rounded-3xl p-6 space-y-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="border-b border-outline-variant/20 pb-4 mb-4 flex justify-between items-center">
              <h2 className="font-serif text-2xl text-primary font-bold">My Expenses</h2>
              <span className="text-xs text-secondary font-sans font-semibold">Track Budget</span>
            </div>

            <div className="space-y-3 font-sans">
              <div className="flex justify-between items-center p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/20">
                <span className="text-xs font-medium text-secondary">Total Budget</span>
                <span className="text-sm font-bold text-primary font-serif">₹{totalBudget > 0 ? totalBudget.toLocaleString() : '0'}</span>
              </div>
              <div className="flex justify-between items-center p-3.5 bg-surface-container-low rounded-xl border border-outline-variant/20">
                <span className="text-xs font-medium text-secondary">Spent</span>
                <span className="text-sm font-bold text-error font-serif">₹{spentAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center p-3.5 bg-tertiary-fixed/40 rounded-xl border border-outline-variant/20">
                <span className="text-xs font-bold text-primary">Money Left</span>
                <span className="text-sm font-bold text-primary font-serif">₹{remainingBudget.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('expenses')}
            className="w-full border border-primary text-primary font-sans font-semibold text-xs sm:text-sm py-3.5 rounded-xl hover:bg-primary hover:text-on-primary transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <span>View All Expenses</span>
            <span className="material-symbols-outlined text-sm">payments</span>
          </button>
        </div>
      </div>

      {/* 5. Account Saved Trip History Section */}
      <div className="bg-surface border border-outline-variant/30 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm">
        <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
          <div>
            <h2 className="font-serif text-2xl text-primary font-bold">My Saved Trip History</h2>
            <p className="text-xs text-on-surface-variant font-sans mt-0.5">Trips saved under {user?.name || 'your account'} ({user?.email})</p>
          </div>
          <button 
            onClick={() => onNavigate('trips')}
            className="text-xs font-sans font-semibold text-primary hover:underline flex items-center gap-1"
          >
            <span>View All Trips ({trips.length})</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>

        {trips.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.slice(0, 3).map((t) => (
              <div
                key={t._id}
                onClick={() => onSelectTrip(t._id)}
                className="bg-surface-container-low border border-outline-variant/20 rounded-2xl overflow-hidden cursor-pointer hover:border-primary hover:shadow-md transition-all group font-sans flex flex-col justify-between"
              >
                <div className="relative h-40 overflow-hidden bg-surface-variant">
                  <img
                    src={getTripImage(t)}
                    alt={t.destination}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 bg-surface/90 backdrop-blur-md px-3 py-0.5 rounded-full text-[10px] font-sans font-bold text-primary border border-outline-variant/30">
                    {t.durationDays} Days
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-primary group-hover:text-secondary transition">
                      {t.fromLocation} → {t.destination}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1">
                      {t.travelerType} • {t.transportPreference}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-outline-variant/20 text-xs">
                    <div>
                      <span className="text-[10px] text-secondary block">Total Budget</span>
                      <span className="font-bold text-primary font-serif text-sm">₹{t.budget?.toLocaleString()}</span>
                    </div>
                    <span className="text-primary font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      View Plan <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 text-center bg-surface-container-low rounded-2xl border border-outline-variant/30 space-y-3">
            <p className="text-xs font-sans text-on-surface-variant">No trip history yet. Click "+ Plan New Trip" above to create your first journey!</p>
            <button
              onClick={() => onNavigate('plan')}
              className="bg-primary text-on-primary font-sans font-semibold text-xs px-6 py-2.5 rounded-xl hover:bg-primary-container transition-all shadow-sm"
            >
              Plan a Trip Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};



