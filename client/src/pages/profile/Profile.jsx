import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export const Profile = ({ onNavigate }) => {
  const { user, logout } = useAuth();
  const [style, setStyle] = useState(user?.travelStyle || 'Relaxed & Cultural');
  const [dietary, setDietary] = useState(user?.dietaryPreference || 'Vegetarian');
  const [msg, setMsg] = useState(null);

  const handleSave = (e) => {
    e.preventDefault();
    setMsg('Preferences updated successfully.');
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Editorial Header */}
      <div className="border-b border-outline-variant/30 pb-6 flex justify-between items-end">
        <div>
          <span className="text-xs font-sans font-semibold uppercase tracking-widest text-secondary block mb-1">
            Account & Settings
          </span>
          <h1 className="font-serif text-4xl text-primary">Traveler Profile</h1>
        </div>
        <button
          onClick={() => {
            logout();
            if (onNavigate) onNavigate('landing');
          }}
          className="text-xs font-sans font-semibold uppercase tracking-widest text-on-tertiary-container border border-on-tertiary-container/40 px-4 py-2 hover:bg-tertiary-fixed/30 transition-colors"
        >
          Sign Out
        </button>
      </div>

      {/* User Card */}
      <div className="bg-surface border border-outline-variant/30 p-8 flex items-center gap-6">
        <div className="w-16 h-16 rounded-full bg-primary-container text-on-primary font-serif font-semibold text-2xl flex items-center justify-center border border-outline-variant/30">
          {user?.name?.[0] || 'T'}
        </div>
        <div>
          <h2 className="font-serif text-2xl text-primary">{user?.name || 'Traveler'}</h2>
          <p className="text-xs text-secondary font-sans mt-0.5">{user?.email || 'traveler@tripwise.ai'}</p>
        </div>
      </div>

      {msg && (
        <div className="p-4 bg-surface-container-low border border-outline-variant/30 text-primary text-xs font-sans font-semibold uppercase tracking-wider">
          {msg}
        </div>
      )}

      {/* Settings Form */}
      <div className="bg-surface border border-outline-variant/30 p-8 space-y-6">
        <h3 className="font-serif text-2xl text-primary border-b border-outline-variant/20 pb-4">Personal Travel Preferences</h3>

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-secondary mb-2">Preferred Travel Style</label>
            <input
              type="text"
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full h-12 px-4 border border-outline-variant/50 bg-background text-xs text-primary focus:outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-secondary mb-2">Dietary Preference</label>
            <select
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              className="w-full h-12 px-4 border border-outline-variant/50 bg-background text-xs text-primary focus:outline-none focus:border-primary"
            >
              {['Vegetarian', 'Non-vegetarian', 'Vegan', 'Jain', 'No preference'].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="bg-primary text-on-primary border border-outline-variant/30 px-8 py-3.5 text-xs font-sans font-semibold uppercase tracking-widest hover:bg-primary-container transition-colors shadow-sm"
          >
            Save Preferences
          </button>
        </form>
      </div>
    </div>
  );
};

