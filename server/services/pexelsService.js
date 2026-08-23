/**
 * Pexels Photo Resolver Service for TripWise AI
 * Dynamically retrieves place & destination photos using Pexels REST API with caching & attribution
 */

const pexelsCache = new Map();

/**
 * Fetch dynamic place photo from Pexels API
 * Query format: "${placeName} ${destination}"
 */
const fetchPexelsPhoto = async (placeName, destination = '') => {
  if (!placeName) return null;

  const apiKey = process.env.PEXELS_API_KEY;
  if (!apiKey || apiKey === 'your_pexels_api_key_here') {
    console.warn('[Pexels Service] No valid PEXELS_API_KEY found in process.env.');
    return { imageUrl: null, imageSource: null, photographer: null, photographerUrl: null };
  }

  const query = `${placeName.trim()} ${destination.trim()}`.trim();
  const cacheKey = query.toLowerCase();

  // Check in-memory session cache
  if (pexelsCache.has(cacheKey)) {
    return pexelsCache.get(cacheKey);
  }

  try {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=1`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: apiKey
      }
    });

    if (response.ok) {
      const data = await response.json();
      const photo = data?.photos?.[0];

      if (photo) {
        const photoInfo = {
          imageUrl: photo.src?.medium || photo.src?.large || photo.src?.original,
          imageSource: 'Pexels',
          photographer: photo.photographer || 'Pexels Contributor',
          photographerUrl: photo.photographer_url || 'https://www.pexels.com',
          pexelsUrl: photo.url || 'https://www.pexels.com'
        };

        pexelsCache.set(cacheKey, photoInfo);
        return photoInfo;
      }
    } else {
      console.warn(`[Pexels API Warning] HTTP ${response.status} for query "${query}"`);
    }
  } catch (error) {
    console.warn(`[Pexels API Error] Failed for query "${query}":`, error.message);
  }

  // Fallback if no Pexels image returned
  const fallback = { imageUrl: null, imageSource: null, photographer: null, photographerUrl: null };
  pexelsCache.set(cacheKey, fallback);
  return fallback;
};

/**
 * Enrich list of places, hotels, restaurants, hidden gems, or itinerary activities
 */
const enrichWithPexelsPhotos = async (items = [], destination = '') => {
  if (!Array.isArray(items) || items.length === 0) return items;

  const enriched = await Promise.all(
    items.map(async (item) => {
      const placeName = item.name || item.title;
      if (!placeName) return item;

      const pexelsPhoto = await fetchPexelsPhoto(placeName, destination);

      return {
        ...item,
        imageUrl: item.imageUrl || pexelsPhoto?.imageUrl || null,
        imageSource: pexelsPhoto?.imageSource || null,
        photographer: pexelsPhoto?.photographer || null,
        photographerUrl: pexelsPhoto?.photographerUrl || null,
        pexelsUrl: pexelsPhoto?.pexelsUrl || null
      };
    })
  );

  return enriched;
};

module.exports = {
  fetchPexelsPhoto,
  enrichWithPexelsPhotos
};
