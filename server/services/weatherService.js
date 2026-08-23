/**
 * Weather Service for TripWise AI
 * Supports OpenWeatherMap (with API Key) and Open-Meteo (Free fallback, zero API key required)
 */

const WMO_CODE_MAP = {
  0: { condition: 'Clear Sky / Sunny', icon: 'wb_sunny', advisory: 'Clear skies, great day for outdoor sightseeing.' },
  1: { condition: 'Mainly Clear', icon: 'wb_sunny', advisory: 'Pleasant weather with clear skies.' },
  2: { condition: 'Partly Cloudy', icon: 'partly_cloudy_day', advisory: 'Mild cloud cover, comfortable for outdoor walks.' },
  3: { condition: 'Overcast', icon: 'cloud', advisory: 'Cloudy skies, comfortable temperatures.' },
  45: { condition: 'Foggy', icon: 'foggy', advisory: 'Reduced visibility in morning; drive carefully.' },
  51: { condition: 'Light Drizzle', icon: 'rainy', advisory: 'Light drizzle expected; carry a small umbrella.' },
  61: { condition: 'Slight Rain', icon: 'rainy', advisory: 'Intermittent rain showers; check indoor attractions.' },
  63: { condition: 'Moderate Rain', icon: 'rainy', advisory: 'Carry an umbrella or raincoat.' },
  71: { condition: 'Snow Showers', icon: 'ac_unit', advisory: 'Cold temperatures; wear warm thermal clothing.' },
  95: { condition: 'Thunderstorm', icon: 'thunderstorm', advisory: 'Thunderstorms possible; stay indoors during peak rain.' }
};

const parseOpenMeteoForecast = (wData) => {
  const daily = wData?.daily;
  if (!daily || !daily.time) return null;

  const forecast = [];
  const daysCount = Math.min(5, daily.time.length);

  for (let i = 0; i < daysCount; i++) {
    const dateStr = daily.time[i];
    const dateObj = new Date(dateStr);
    const dayLabel = `Day ${i + 1}`;
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const tempHigh = Math.round(daily.temperature_2m_max[i]);
    const tempLow = Math.round(daily.temperature_2m_min[i]);
    const code = daily.weathercode[i];

    const weatherInfo = WMO_CODE_MAP[code] || {
      condition: 'Partly Cloudy',
      icon: 'partly_cloudy_day',
      advisory: 'Moderate temperatures all day.'
    };

    forecast.push({
      day: dayLabel,
      date: formattedDate,
      tempHigh,
      tempLow,
      condition: weatherInfo.condition,
      icon: weatherInfo.icon,
      advisory: weatherInfo.advisory
    });
  }

  return forecast;
};

const parseOpenWeatherForecast = (data) => {
  if (!data || !data.list) return null;

  const dailyMap = {};
  data.list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0];
    if (!dailyMap[date]) {
      dailyMap[date] = { temps: [], conditions: [], icon: item.weather[0]?.icon };
    }
    dailyMap[date].temps.push(item.main.temp);
    dailyMap[date].conditions.push(item.weather[0]?.main);
  });

  const dates = Object.keys(dailyMap).slice(0, 5);
  return dates.map((dateStr, idx) => {
    const temps = dailyMap[dateStr].temps;
    const dateObj = new Date(dateStr);
    const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const tempHigh = Math.round(Math.max(...temps));
    const tempLow = Math.round(Math.min(...temps));
    const condition = dailyMap[dateStr].conditions[0] || 'Sunny';

    return {
      day: `Day ${idx + 1}`,
      date: formattedDate,
      tempHigh,
      tempLow,
      condition,
      icon: condition.toLowerCase().includes('rain') ? 'rainy' : condition.toLowerCase().includes('cloud') ? 'partly_cloudy_day' : 'wb_sunny',
      advisory: `${condition} conditions expected. Great for travel!`
    };
  });
};

const getDefaultForecast = (city) => {
  const today = new Date();
  const forecast = [];
  const conditions = [
    { condition: 'Sunny & Warm', icon: 'wb_sunny', advisory: `Clear skies ideal for beach walks and outdoor sightseeing in ${city}.` },
    { condition: 'Partly Cloudy', icon: 'partly_cloudy_day', advisory: 'Pleasant temperatures all afternoon.' },
    { condition: 'Light Scattered Rain', icon: 'rainy', advisory: 'Brief morning drizzle expected; indoor museum visit recommended.' },
    { condition: 'Sunny', icon: 'wb_sunny', advisory: 'Clear conditions for your sunset tour.' },
    { condition: 'Sunny', icon: 'wb_sunny', advisory: 'Great morning weather for local souvenir shopping.' }
  ];

  for (let i = 0; i < 5; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const dateLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const c = conditions[i % conditions.length];
    forecast.push({
      day: `Day ${i + 1}`,
      date: dateLabel,
      tempHigh: 30 - (i % 2),
      tempLow: 24 - (i % 2),
      condition: c.condition,
      icon: c.icon,
      advisory: c.advisory
    });
  }

  return forecast;
};

const getWeatherForecast = async (destination) => {
  const city = destination || 'Goa';
  const apiKey = process.env.WEATHER_API_KEY;

  // 1. OpenWeatherMap API (if key provided)
  if (apiKey && apiKey !== 'your_weather_api_key_here') {
    try {
      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`;
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        const forecast = parseOpenWeatherForecast(data);
        if (forecast && forecast.length > 0) return forecast;
      }
    } catch (err) {
      console.warn('[Weather Service Warning] OpenWeatherMap API failed:', err.message);
    }
  }

  // 2. Open-Meteo Free API (Zero API key required)
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoRes = await fetch(geoUrl);
    if (geoRes.ok) {
      const geoData = await geoRes.json();
      const location = geoData?.results?.[0];
      if (location) {
        const { latitude, longitude } = location;
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=auto`;
        const weatherRes = await fetch(weatherUrl);
        if (weatherRes.ok) {
          const wData = await weatherRes.json();
          const forecast = parseOpenMeteoForecast(wData);
          if (forecast && forecast.length > 0) return forecast;
        }
      }
    }
  } catch (err) {
    console.warn('[Weather Service Warning] Open-Meteo API failed:', err.message);
  }

  // 3. Fallback Default Forecast
  return getDefaultForecast(city);
};

module.exports = {
  getWeatherForecast
};
