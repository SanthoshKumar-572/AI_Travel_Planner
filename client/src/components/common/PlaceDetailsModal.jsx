import React from 'react';
import { getLocationImage } from '../../utils/imageUtils';

export const PlaceDetailsModal = ({ place, destination = '', onClose, onOpenChat }) => {
  if (!place) return null;

  const name = place.name || place.title || 'Travel Place';
  const category = place.category || place.type || 'Sightseeing';
  const description = place.description || 'Explore this beautiful travel destination with rich natural views, culture, and memorable experiences.';
  const entryFee = place.entryFee !== undefined ? `₹${place.entryFee}` : (place.cost ? `₹${place.cost}` : 'Free Entry');
  const duration = place.recommendedDuration || place.duration || '1.5 - 2 Hours';
  const locationText = place.location || place.address || `${name}, ${destination}`;
  const whySpecial = place.whySpecial || place.tagline || 'Popular attraction known for breathtaking scenery and local culture.';

  const rawImg = place.imageUrl || place.image;
  const imageSrc = (typeof rawImg === 'string' && (rawImg.startsWith('http://') || rawImg.startsWith('https://') || rawImg.startsWith('/api/places'))) 
    ? rawImg 
    : getLocationImage(name, category, destination);

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name + ' ' + destination)}`;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200 font-sans">
      <div 
        className="bg-surface border border-outline-variant/40 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl space-y-0 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Image Banner */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-surface-container-low">
          <img 
            src={imageSrc} 
            alt={name} 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = getLocationImage(name, category);
            }}
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-all shadow-md"
            title="Close"
          >
            <span className="material-symbols-outlined text-xl">close</span>
          </button>

          {/* Place Category Badge */}
          <div className="absolute top-4 left-4 bg-surface/90 backdrop-blur-md border border-outline-variant/30 text-primary font-sans font-bold text-[10px] uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
            {category}
          </div>

          {/* Header Title inside overlay */}
          <div className="absolute bottom-4 left-5 right-5 text-on-primary">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-tight">{name}</h2>
            <p className="text-xs text-primary-fixed-dim mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <span>{locationText}</span>
            </p>
          </div>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 space-y-5">
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/20">
              <span className="text-[10px] text-secondary font-bold uppercase tracking-wider block mb-0.5">Entry Ticket</span>
              <span className="text-sm font-bold text-primary font-serif">{entryFee}</span>
            </div>
            <div className="bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/20">
              <span className="text-[10px] text-secondary font-bold uppercase tracking-wider block mb-0.5">Duration</span>
              <span className="text-sm font-bold text-primary font-serif">{duration}</span>
            </div>
            <div className="bg-surface-container-low p-3.5 rounded-2xl border border-outline-variant/20 col-span-2 sm:col-span-1">
              <span className="text-[10px] text-secondary font-bold uppercase tracking-wider block mb-0.5">Best Time</span>
              <span className="text-sm font-bold text-primary font-serif">Morning / Afternoon</span>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="space-y-2">
            <h4 className="font-serif text-lg font-bold text-primary">About this place</h4>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed font-sans">
              {description}
            </p>
          </div>

          {/* Highlight Note */}
          <div className="p-4 bg-tertiary-fixed/30 border border-outline-variant/30 rounded-2xl text-xs text-primary flex items-start gap-3">
            <span className="material-symbols-outlined text-xl text-tertiary-container shrink-0 mt-0.5">star</span>
            <div>
              <span className="font-bold block mb-0.5">Why Special:</span>
              <span className="text-on-surface-variant">{whySpecial}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-outline-variant/20 flex flex-col sm:flex-row gap-3">
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-surface-container-low border border-outline-variant/40 hover:border-primary text-primary font-sans font-semibold text-xs py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined text-sm text-rose-600">map</span>
              <span>Open in Google Maps</span>
            </a>

            {onOpenChat && (
              <button
                onClick={() => {
                  onClose();
                  onOpenChat(`Tell me best places to visit near ${name} in ${destination}`);
                }}
                className="flex-1 bg-primary text-on-primary font-sans font-semibold text-xs py-3.5 rounded-xl hover:bg-primary-container transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-sm">chat_bubble</span>
                <span>Ask Travel Assistant</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
