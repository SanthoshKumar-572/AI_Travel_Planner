import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { fetchMyTripsApi, deleteTripApi } from '../../api/trips';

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

export const MyTripsPage = ({ onNavigate, onSelectTrip }) => {
  const { user, token } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTrips = async () => {
      if (token) {
        const res = await fetchMyTripsApi(token);
        if (res.success) {
          setTrips(res.data.trips);
        }
      }
      setLoading(false);
    };
    loadTrips();
  }, [token]);

  const handleDeleteTrip = async (e, tripId) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this trip plan?')) {
      const res = await deleteTripApi(tripId, token);
      if (res.success) {
        setTrips((prev) => prev.filter((t) => t._id !== tripId));
      }
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto font-sans">
      {/* Header */}
      <div className="bg-surface border border-outline-variant/30 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary">My Trips</h1>
          <p className="text-sm text-on-surface-variant font-sans mt-1">
            Saved trips and travel history for {user?.name || 'your account'}.
          </p>
        </div>
        <button
          onClick={() => onNavigate('plan')}
          className="bg-primary text-on-primary font-sans font-semibold text-xs px-6 py-3.5 rounded-xl hover:bg-primary-container transition-all shadow-sm flex items-center gap-2 shrink-0"
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          <span>+ Plan New Trip</span>
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center bg-surface border border-outline-variant/30 rounded-2xl shadow-sm">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-sans text-secondary uppercase tracking-wider">Loading your saved trip history...</p>
        </div>
      ) : trips.length === 0 ? (
        <div className="p-12 text-center bg-surface border border-outline-variant/30 rounded-2xl max-w-md mx-auto space-y-4 shadow-sm">
          <div className="w-14 h-14 rounded-2xl bg-surface-container-low text-primary flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-3xl">flight_takeoff</span>
          </div>
          <h3 className="font-serif text-2xl text-primary font-bold">No saved trips found</h3>
          <p className="text-xs text-on-surface-variant font-sans">
            You haven't created any trip plans yet. Start planning your first journey now!
          </p>
          <button
            onClick={() => onNavigate('plan')}
            className="bg-primary text-on-primary font-sans font-semibold text-xs px-6 py-3 rounded-xl hover:bg-primary-container transition-all shadow-sm"
          >
            Plan a Trip
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center border-b border-outline-variant/20 pb-3">
            <h2 className="font-serif text-xl font-bold text-primary">Saved Trip History ({trips.length})</h2>
            <span className="text-xs text-secondary font-sans">Saved under {user?.email}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.map((t) => (
              <div
                key={t._id}
                onClick={() => onSelectTrip(t._id)}
                className="bg-surface border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-primary transition-all cursor-pointer group flex flex-col justify-between relative"
              >
                <div className="relative h-48 overflow-hidden bg-surface-container-low">
                  <img
                    src={getTripImage(t)}
                    alt={t.destination}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 flex items-center gap-2">
                    <span className="bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-sans font-bold text-primary border border-outline-variant/30">
                      {t.durationDays} Days / {t.durationNights} Nights
                    </span>
                    <button
                      onClick={(e) => handleDeleteTrip(e, t._id)}
                      className="w-7 h-7 rounded-full bg-surface/90 backdrop-blur-md border border-outline-variant/30 flex items-center justify-center text-error hover:bg-error hover:text-white transition-colors"
                      title="Delete Trip"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>

                <div className="p-5 space-y-3 font-sans">
                  <div>
                    <span className="text-[11px] text-secondary font-semibold uppercase tracking-wider block mb-1">
                      {t.startDate} – {t.endDate}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-primary group-hover:text-primary-container transition">
                      {t.fromLocation} → {t.destination}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-1">
                      {t.travelerType} • {t.transportPreference} • {t.hotelPreference} Stay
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
        </div>
      )}
    </div>
  );
};

