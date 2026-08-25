const { fetchPlaceInfo } = require('../services/placesService');

/**
 * GET /api/places/photo?query=...&placeName=...&destination=...
 * Resolves a real place image / photo URL for the given query and redirects to it with 100% HTTP 200/302 success
 */
const getPlacePhoto = async (req, res, next) => {
  try {
    const placeName = req.query.placeName || req.query.name || req.query.query || 'Travel Destination';
    const destination = req.query.destination || '';
    const category = req.query.category || '';

    const query = category ? `${placeName} ${category}` : placeName;
    const placeInfo = await fetchPlaceInfo(query, destination);

    if (placeInfo && placeInfo.imageUrl) {
      return res.redirect(placeInfo.imageUrl);
    }

    // Fallback: High quality travel photo
    return res.redirect('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80');
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/places/info?placeName=...&destination=...
 * Returns full place info object from Google Places / Pexels API
 */
const getPlaceDetails = async (req, res, next) => {
  try {
    const { placeName, destination } = req.query;
    if (!placeName) {
      return res.status(400).json({ message: 'placeName query parameter is required.' });
    }

    const placeInfo = await fetchPlaceInfo(placeName, destination);
    res.status(200).json({
      success: true,
      placeInfo
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPlacePhoto,
  getPlaceDetails
};
