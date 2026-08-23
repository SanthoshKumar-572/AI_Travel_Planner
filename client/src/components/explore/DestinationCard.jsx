import React from 'react';
import { SmartImage } from '../common/SmartImage';

export const DestinationCard = ({ dest, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white border border-surface-container-high rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition cursor-pointer group"
    >
      <div className="relative h-48">
        <SmartImage
          src={dest.image || dest.imageUrl}
          alt={dest.name}
          category="destination"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-secondary">
          {dest.category}
        </span>
      </div>
      <div className="p-5 space-y-3">
        <div>
          <h3 className="font-bold text-base text-primary group-hover:text-secondary transition">{dest.name}</h3>
          <p className="text-xs text-on-surface-variant mt-1 line-clamp-2">{dest.tagline}</p>
        </div>
        <div className="flex justify-between items-center pt-3 border-t border-surface-variant text-xs">
          <span className="text-outline font-medium">Est: {dest.estBudget}</span>
          <span className="text-secondary font-semibold group-hover:translate-x-1 transition flex items-center gap-1">
            Plan Trip <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </span>
        </div>
      </div>
    </div>
  );
};
