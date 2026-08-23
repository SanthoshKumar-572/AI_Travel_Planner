/**
 * Google Places Photo & Info Resolver Service for TripWise AI
 * Uses Google Places API (Text Search & Photo Endpoint) with caching & graceful fallbacks
 */

const placeCache = new Map();

/**
 * Searches Google Places API for a place name in a destination
 * Returns placeId, location, rating, address, and resolved photo URL
 */
const fetchPlaceInfo = async (placeName, destination) => {
  if (!placeName) return null;

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const searchQuery = `${placeName.trim()}, ${destination ? destination.trim() : ''}`.trim();
  const cacheKey = searchQuery.toLowerCase();

  // 1. Check in-memory session cache to avoid duplicate API calls
  if (placeCache.has(cacheKey)) {
    return placeCache.get(cacheKey);
  }

  // 2. If Google Maps API Key is provided, call Google Places Text Search API
  if (apiKey && apiKey !== 'AIzaSy_TripWise_Google_Maps_Default_Key' && !apiKey.includes('Default_Key')) {
    try {
      const searchUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(searchQuery)}&key=${apiKey}`;
      const res = await fetch(searchUrl);

      if (res.ok) {
        const data = await res.json();
        const firstResult = data?.results?.[0];

        if (firstResult) {
          const placeId = firstResult.place_id;
          const photoReference = firstResult.photos?.[0]?.photo_reference;
          const rating = firstResult.rating;
          const address = firstResult.formatted_address;
          const lat = firstResult.geometry?.location?.lat;
          const lng = firstResult.geometry?.location?.lng;

          let imageUrl = null;
          if (photoReference) {
            imageUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${photoReference}&key=${apiKey}`;
          }

          const result = {
            name: firstResult.name || placeName,
            placeId,
            imageUrl,
            address,
            rating,
            location: { lat, lng }
          };

          placeCache.set(cacheKey, result);
          return result;
        }
      }
    } catch (err) {
      console.warn(`[Places Service Warning] Google Places API error for "${searchQuery}":`, err.message);
    }
  }

  // 3. Fallback: Return structured object without fabricating images (imageUrl = null)
  const fallbackResult = {
    name: placeName,
    placeId: null,
    imageUrl: null,
    address: `${placeName}, ${destination}`,
    rating: null,
    location: null
  };

  placeCache.set(cacheKey, fallbackResult);
  return fallbackResult;
};

/**
 * Batch enriches lists of places, hotels, restaurants, hidden gems with Google Places photos
 */
const enrichPlacesWithPhotos = async (items = [], destination = '') => {
  if (!Array.isArray(items) || items.length === 0) return items;

  const enriched = await Promise.all(
    items.map(async (item) => {
      const placeName = item.name || item.title;
      if (!placeName) return item;

      const placeInfo = await fetchPlaceInfo(placeName, destination);

      return {
        ...item,
        placeId: item.placeId || placeInfo?.placeId || null,
        imageUrl: item.imageUrl || placeInfo?.imageUrl || null,
        rating: item.rating || placeInfo?.rating || null,
        address: item.address || placeInfo?.address || null
      };
    })
  );

  return enriched;
};

module.exports = {
  fetchPlaceInfo,
  enrichPlacesWithPhotos
};
