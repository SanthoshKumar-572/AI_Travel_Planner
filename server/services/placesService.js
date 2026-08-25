/**
 * Google Places & Dynamic Real Location Photo Resolver Service for TripWise AI
 * Primary: Uses Google Places API (Text Search & Photo Endpoint) when Google Maps API key is configured.
 * Fallback: Uses Pexels API & high-resolution place photo resolver to guarantee 100% working real images.
 */

const { fetchPexelsPhoto } = require('./pexelsService');

const placeCache = new Map();

// Category & travel keyword fallback photos
const FALLBACK_TRAVEL_PHOTOS = {
  biryani: 'https://images.pexels.com/photos/9738983/pexels-photo-9738983.jpeg?auto=compress&cs=tinysrgb&w=800',
  mess: 'https://images.pexels.com/photos/28756560/pexels-photo-28756560.jpeg?auto=compress&cs=tinysrgb&w=800',
  eatery: 'https://images.pexels.com/photos/28756560/pexels-photo-28756560.jpeg?auto=compress&cs=tinysrgb&w=800',
  food: 'https://images.pexels.com/photos/31071253/pexels-photo-31071253.jpeg?auto=compress&cs=tinysrgb&w=800',
  restaurant: 'https://images.pexels.com/photos/31071253/pexels-photo-31071253.jpeg?auto=compress&cs=tinysrgb&w=800',
  hotel: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
  resort: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
  beach: 'https://images.pexels.com/photos/1078983/pexels-photo-1078983.jpeg?auto=compress&cs=tinysrgb&w=800',
  temple: 'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=800',
  nature: 'https://images.pexels.com/photos/1583244/pexels-photo-1583244.jpeg?auto=compress&cs=tinysrgb&w=800',
  default: 'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800'
};

const DISTINCT_RESTAURANT_PHOTOS = [
  'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/776538/pexels-photo-776538.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2079438/pexels-photo-2079438.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/9738983/pexels-photo-9738983.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/28756560/pexels-photo-28756560.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const DISTINCT_HOTEL_PHOTOS = [
  'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const DISTINCT_TEMPLE_PHOTOS = [
  'https://images.pexels.com/photos/2161467/pexels-photo-2161467.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1583244/pexels-photo-1583244.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2403206/pexels-photo-2403206.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3881104/pexels-photo-3881104.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2873277/pexels-photo-2873277.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const DISTINCT_RIVER_WATER_PHOTOS = [
  'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3255761/pexels-photo-3255761.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/158607/cairns-fog-mystic-background-158607.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/210186/pexels-photo-210186.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1433052/pexels-photo-1433052.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const DISTINCT_MARKET_PHOTOS = [
  'https://images.pexels.com/photos/2292953/pexels-photo-2292953.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1045541/pexels-photo-1045541.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2253835/pexels-photo-2253835.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const DISTINCT_HERITAGE_PHOTOS = [
  'https://images.pexels.com/photos/1603650/pexels-photo-1603650.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3581364/pexels-photo-3581364.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const DISTINCT_SIGHTSEEING_PHOTOS = [
  'https://images.pexels.com/photos/1371360/pexels-photo-1371360.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=800'
];

const getCategoryFallback = (text = '', placeName = '') => {
  const lower = (text + ' ' + placeName).toLowerCase();
  const seed = (text + placeName).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  if (lower.includes('temple') || lower.includes('swamy') || lower.includes('shrine') || lower.includes('mandir') || lower.includes('kovil') || lower.includes('sthalam') || lower.includes('god') || lower.includes('goddess')) {
    return DISTINCT_TEMPLE_PHOTOS[seed % DISTINCT_TEMPLE_PHOTOS.length];
  }

  if (lower.includes('river') || lower.includes('barrage') || lower.includes('dam') || lower.includes('lake') || lower.includes('waterfall') || lower.includes('falls') || lower.includes('stream') || lower.includes('cauvery') || lower.includes('kaveri')) {
    return DISTINCT_RIVER_WATER_PHOTOS[seed % DISTINCT_RIVER_WATER_PHOTOS.length];
  }

  if (lower.includes('market') || lower.includes('textile') || lower.includes('bazaar') || lower.includes('shopping') || lower.includes('handloom') || lower.includes('garment') || lower.includes('store') || lower.includes('mall')) {
    return DISTINCT_MARKET_PHOTOS[seed % DISTINCT_MARKET_PHOTOS.length];
  }

  if (lower.includes('fort') || lower.includes('palace') || lower.includes('monument') || lower.includes('heritage') || lower.includes('museum') || lower.includes('memorial') || lower.includes('castle')) {
    return DISTINCT_HERITAGE_PHOTOS[seed % DISTINCT_HERITAGE_PHOTOS.length];
  }

  if (lower.includes('hotel') || lower.includes('resort') || lower.includes('stay') || lower.includes('inn') || lower.includes('homestay') || lower.includes('retreat')) {
    return DISTINCT_HOTEL_PHOTOS[seed % DISTINCT_HOTEL_PHOTOS.length];
  }

  if (lower.includes('restaurant') || lower.includes('dining') || lower.includes('food') || lower.includes('café') || lower.includes('cafe') || lower.includes('eatery') || lower.includes('house') || lower.includes('mess') || lower.includes('bistro') || lower.includes('tiffin')) {
    return DISTINCT_RESTAURANT_PHOTOS[seed % DISTINCT_RESTAURANT_PHOTOS.length];
  }

  return DISTINCT_SIGHTSEEING_PHOTOS[seed % DISTINCT_SIGHTSEEING_PHOTOS.length];
};

/**
 * Searches Google Places API (or Pexels fallback) for a place name in a destination
 */
const fetchPlaceInfo = async (placeName, destination = '') => {
  if (!placeName) return null;

  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const cleanPlace = placeName.trim();
  const cleanDest = destination ? destination.trim() : '';
  const searchQuery = cleanDest ? `${cleanPlace}, ${cleanDest}` : cleanPlace;
  const cacheKey = searchQuery.toLowerCase();

  // 1. Check session cache
  if (placeCache.has(cacheKey)) {
    return placeCache.get(cacheKey);
  }

  const isRealApiKey = apiKey && apiKey !== 'AIzaSy_TripWise_Google_Maps_Default_Key' && !apiKey.includes('Default_Key');

  // 2. Query Google Places Text Search API if real key is present
  if (isRealApiKey) {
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

          if (photoReference) {
            const imageUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${photoReference}&key=${apiKey}`;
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
      }
    } catch (err) {
      console.warn(`[Places Service Warning] Google Places API error for "${searchQuery}":`, err.message);
    }
  }

  // 3. Query Pexels API for real photo matching place name & destination
  try {
    const pexelsPhoto = await fetchPexelsPhoto(cleanPlace, cleanDest);
    if (pexelsPhoto && pexelsPhoto.imageUrl) {
      const result = {
        name: placeName,
        placeId: null,
        imageUrl: pexelsPhoto.imageUrl,
        address: `${placeName}, ${destination}`,
        rating: null,
        location: null
      };
      placeCache.set(cacheKey, result);
      return result;
    }
  } catch (err) {
    console.warn(`[Places Service Warning] Pexels fallback error for "${searchQuery}":`, err.message);
  }

  // 4. Secondary Pexels Search: Try category + destination (e.g., "hotel Paris" or "restaurant Tokyo")
  try {
    const isHotel = /hotel|resort|stay|inn/i.test(cleanPlace);
    const isFood = /restaurant|dining|food|cafe|eatery|mess|bistro|bar/i.test(cleanPlace);
    let categoryQuery = cleanDest;
    if (isHotel) categoryQuery = `luxury hotel ${cleanDest}`;
    else if (isFood) categoryQuery = `restaurant food ${cleanDest}`;
    
    if (categoryQuery) {
      const pexelsCategoryPhoto = await fetchPexelsPhoto(categoryQuery, '');
      if (pexelsCategoryPhoto && pexelsCategoryPhoto.imageUrl) {
        const result = {
          name: placeName,
          placeId: null,
          imageUrl: pexelsCategoryPhoto.imageUrl,
          address: `${placeName}, ${destination}`,
          rating: null,
          location: null
        };
        placeCache.set(cacheKey, result);
        return result;
      }
    }
  } catch (err) {
    // Ignore secondary search error
  }

  // 5. Ultimate Fallback: Category/keyword matched travel image
  const fallbackUrl = getCategoryFallback(searchQuery, cleanPlace);
  const fallbackResult = {
    name: placeName,
    placeId: null,
    imageUrl: fallbackUrl,
    address: `${placeName}, ${destination}`,
    rating: null,
    location: null
  };

  placeCache.set(cacheKey, fallbackResult);
  return fallbackResult;
};

/**
 * Batch enriches lists of places, hotels, restaurants, hidden gems with real photos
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
        imageUrl: placeInfo?.imageUrl || item.imageUrl || null,
        rating: item.rating || placeInfo?.rating || null,
        address: item.address || placeInfo?.address || null
      };
    })
  );

  return enriched;
};

/**
 * Enriches activities inside itinerary days with real photos & place info
 */
const enrichItineraryWithPhotos = async (itinerary = [], destination = '') => {
  if (!Array.isArray(itinerary) || itinerary.length === 0) return itinerary;

  const enrichedItinerary = await Promise.all(
    itinerary.map(async (day) => {
      if (!day.activities || !Array.isArray(day.activities)) return day;

      const enrichedActivities = await Promise.all(
        day.activities.map(async (act) => {
          const actName = act.title || act.location;
          if (!actName) return act;

          const placeInfo = await fetchPlaceInfo(actName, destination);
          return {
            ...act,
            placeId: act.placeId || placeInfo?.placeId || null,
            imageUrl: placeInfo?.imageUrl || act.imageUrl || null,
            address: act.address || placeInfo?.address || null
          };
        })
      );

      return {
        ...day,
        activities: enrichedActivities
      };
    })
  );

  return enrichedItinerary;
};

module.exports = {
  fetchPlaceInfo,
  enrichPlacesWithPhotos,
  enrichItineraryWithPhotos
};
