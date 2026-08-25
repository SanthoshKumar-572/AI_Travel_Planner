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
    return { imageUrl: null, imageSource: null, photographer: null, photographerUrl: null };
  }

  const cleanPlace = placeName.trim();
  const cleanDest = destination ? destination.trim() : '';
  const cacheKey = `${cleanPlace} ${cleanDest}`.toLowerCase();

  // Check in-memory session cache
  if (pexelsCache.has(cacheKey)) {
    return pexelsCache.get(cacheKey);
  }

  // Multi-query search order:
  // 1. "PlaceName Destination"
  // 2. "PlaceName"
  // 3. "Destination Food / Hotel"
  const isHotel = /hotel|resort|stay|homestay|inn|retreat/i.test(cleanPlace);
  const isFood = /restaurant|dining|food|cafe|coffee|eatery|mess|bistro|bar|house|tiffin/i.test(cleanPlace);
  const isTemple = /temple|swamy|shrine|mandir|kovil|sthalam/i.test(cleanPlace);
  const isRiver = /river|barrage|dam|lake|waterfall|falls|stream|cauvery|kaveri/i.test(cleanPlace);
  const isMarket = /market|textile|bazaar|shopping|handloom|garment/i.test(cleanPlace);
  const isFort = /fort|palace|monument|heritage|museum/i.test(cleanPlace);

  const searchQueries = [
    `${cleanPlace} ${cleanDest}`,
    cleanPlace
  ];

  if (isHotel && cleanDest) searchQueries.push(`${cleanDest} hotel resort`);
  if (isFood && cleanDest) searchQueries.push(`${cleanDest} food restaurant`);
  if (isTemple) searchQueries.push(`Indian temple ${cleanDest}`.trim(), 'Indian temple');
  if (isRiver) searchQueries.push(`river dam barrage ${cleanDest}`.trim(), 'river landscape');
  if (isMarket) searchQueries.push(`textile market bazaar ${cleanDest}`.trim(), 'Indian market bazaar');
  if (isFort) searchQueries.push(`fort palace ${cleanDest}`.trim(), 'ancient fort India');

  for (const q of searchQueries) {
    if (!q.trim()) continue;
    try {
      const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(q.trim())}&per_page=3`;
      const response = await fetch(url, {
        method: 'GET',
        headers: { Authorization: apiKey }
      });

      if (response.ok) {
        const data = await response.json();
        const photos = data?.photos || [];

        if (photos.length > 0) {
          // Select photo deterministically based on place name hash
          const hash = cleanPlace.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
          const photo = photos[hash % photos.length];

          const photoInfo = {
            imageUrl: photo.src?.large || photo.src?.medium || photo.src?.original,
            imageSource: 'Pexels',
            photographer: photo.photographer || 'Pexels Contributor',
            photographerUrl: photo.photographer_url || 'https://www.pexels.com',
            pexelsUrl: photo.url || 'https://www.pexels.com'
          };

          pexelsCache.set(cacheKey, photoInfo);
          return photoInfo;
        }
      }
    } catch (error) {
      console.warn(`[Pexels API Error] Failed for query "${q}":`, error.message);
    }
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
