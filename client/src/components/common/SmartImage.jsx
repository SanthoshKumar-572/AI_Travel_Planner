import React, { useState } from 'react';
import { getLocationImage } from '../../utils/imageUtils';

const CATEGORY_FALLBACK_IMAGES = {
  restaurant: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
  dining: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
  food: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
  hotel: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
  resort: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
  temple: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=800',
  shrine: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=800',
  river: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800',
  barrage: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800',
  lake: 'https://images.pexels.com/photos/3255761/pexels-photo-3255761.jpeg?auto=compress&cs=tinysrgb&w=800',
  market: 'https://images.pexels.com/photos/2292953/pexels-photo-2292953.jpeg?auto=compress&cs=tinysrgb&w=800',
  textile: 'https://images.pexels.com/photos/2292953/pexels-photo-2292953.jpeg?auto=compress&cs=tinysrgb&w=800',
  fort: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=800',
  palace: 'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=800',
  place: 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800'
};

const resolveCategoryFallback = (alt = '', category = 'place') => {
  const text = (alt + ' ' + category).toLowerCase();
  if (text.includes('temple') || text.includes('swamy') || text.includes('shrine') || text.includes('mandir')) return CATEGORY_FALLBACK_IMAGES.temple;
  if (text.includes('river') || text.includes('barrage') || text.includes('dam') || text.includes('lake') || text.includes('falls')) return CATEGORY_FALLBACK_IMAGES.river;
  if (text.includes('market') || text.includes('textile') || text.includes('bazaar') || text.includes('shopping')) return CATEGORY_FALLBACK_IMAGES.market;
  if (text.includes('fort') || text.includes('palace') || text.includes('monument')) return CATEGORY_FALLBACK_IMAGES.fort;
  if (text.includes('hotel') || text.includes('resort') || text.includes('stay')) return CATEGORY_FALLBACK_IMAGES.hotel;
  if (text.includes('restaurant') || text.includes('dining') || text.includes('food')) return CATEGORY_FALLBACK_IMAGES.restaurant;
  return CATEGORY_FALLBACK_IMAGES.place;
};

export const SmartImage = ({ src, alt = '', className = "h-44 w-full object-cover", category = 'place', destination = '' }) => {
  const [hasError, setHasError] = useState(false);

  const fallback = resolveCategoryFallback(alt, category);

  let primarySrc = src;
  if (!primarySrc || primarySrc === 'null' || primarySrc === 'undefined') {
    primarySrc = getLocationImage(alt, category, destination);
  }

  return (
    <img
      src={hasError ? fallback : primarySrc}
      alt={alt || 'Travel location'}
      loading="lazy"
      className={className}
      onError={() => {
        if (!hasError) setHasError(true);
      }}
    />
  );
};
