/**
 * Client-side Google Places & Real Location Maps Image Resolver
 * Dynamically constructs Google Places photo & location map URLs for places, hotels, and activities
 */

export const getLocationImage = (placeName = '', category = 'place', destination = '') => {
  const queryName = (placeName || '').trim();
  const queryDest = (destination || '').trim();
  const queryCat = (category || 'place').trim();

  if (!queryName && !queryDest) {
    return '/api/places/photo?query=Travel+Destination';
  }

  return `/api/places/photo?placeName=${encodeURIComponent(queryName)}&destination=${encodeURIComponent(queryDest)}&category=${encodeURIComponent(queryCat)}`;
};

