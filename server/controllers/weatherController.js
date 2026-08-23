const { getWeatherForecast } = require('../services/weatherService');

/**
 * @desc Get live weather forecast for a destination city
 * @route GET /api/weather?city=Goa
 */
const getWeather = async (req, res, next) => {
  try {
    const city = req.query.city || 'Goa';
    const forecast = await getWeatherForecast(city);
    res.json({
      success: true,
      city,
      weatherForecast: forecast
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWeather
};
