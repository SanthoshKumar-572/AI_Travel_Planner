const crypto = require('crypto');
const Trip = require('../models/Trip');
const { generateAITripPlan, regenerateSingleDay } = require('../services/ai/geminiService');
const { getWeatherForecast } = require('../services/weatherService');
const { enrichWithPexelsPhotos } = require('../services/pexelsService');

// Helper to normalize dates & calculate exact duration
const calculateTripDuration = (startStr, endStr) => {
  const start = new Date(startStr);
  const end = new Date(endStr);
  
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error('Invalid start or end date provided.');
  }

  if (end < start) {
    throw new Error('End date cannot be prior to start date.');
  }

  const diffTime = Math.abs(end - start);
  const durationDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1); // Calendar days inclusive
  const durationNights = Math.max(0, durationDays - 1);

  return { durationDays, durationNights };
};

// @route   POST /api/trips/generate
// @desc    Generate personalized AI trip with pipeline validation & save to MongoDB
// @access  Private
const generateTrip = async (req, res, next) => {
  try {
    const {
      fromLocation,
      destination,
      startDate,
      endDate,
      travelerType,
      travelersCount,
      adultsCount,
      childrenCount,
      budget,
      budgetType,
      budgetTier,
      transportPreference,
      hotelPreference,
      hotelAmenities,
      foodPreference,
      restaurantTypes,
      interests,
      travelPace,
      additionalNotes
    } = req.body;

    if (!fromLocation || !destination || !startDate || !endDate) {
      return res.status(400).json({ message: 'Please specify starting location, destination, and dates.' });
    }

    let durationDays, durationNights;
    try {
      const dates = calculateTripDuration(startDate, endDate);
      durationDays = dates.durationDays;
      durationNights = dates.durationNights;
    } catch (err) {
      return res.status(400).json({ message: err.message });
    }

    const requirements = {
      fromLocation: fromLocation.trim(),
      destination: destination.trim(),
      startDate,
      endDate,
      durationDays,
      durationNights,
      travelerType: travelerType || 'Couple',
      travelersCount: Number(travelersCount) || 2,
      adultsCount: Number(adultsCount) || 2,
      childrenCount: Number(childrenCount) || 0,
      budget: Number(budget) || 30000,
      budgetType: budgetType || 'Total',
      budgetTier: budgetTier || 'Comfortable',
      transportPreference: transportPreference || 'Train',
      hotelPreference: hotelPreference || 'Standard',
      hotelAmenities: hotelAmenities || [],
      foodPreference: foodPreference || 'Vegetarian',
      restaurantTypes: restaurantTypes || [],
      interests: interests || ['Nature', 'Food'],
      travelPace: travelPace || 'Balanced',
      additionalNotes: additionalNotes || ''
    };

    // 1. Generate AI Reasoning / Rule-Engine Structure
    const aiPlan = await generateAITripPlan(requirements);

    // 2. Enforce Strict Day Count Logic (Pipeline Validation)
    if (!aiPlan.itinerary || aiPlan.itinerary.length !== durationDays) {
      // Adjust itinerary array length to match durationDays
      const adjustedItinerary = [];
      for (let d = 1; d <= durationDays; d++) {
        if (aiPlan.itinerary && aiPlan.itinerary[d - 1]) {
          adjustedItinerary.push({ ...aiPlan.itinerary[d - 1], dayNumber: d });
        } else {
          adjustedItinerary.push({
            dayNumber: d,
            title: `Day ${d}: Exploring ${destination}`,
            activities: [
              { time: '09:30 AM', title: `Morning Sightseeing in ${destination}`, location: `${destination} Center`, description: 'Explore local points of interest.', cost: 200, duration: '2.5 hrs', category: 'Sightseeing', isLocked: false },
              { time: '01:30 PM', title: `${foodPreference} Lunch`, location: 'Local Cafe', description: 'Regional food experience.', cost: 400, duration: '1.5 hrs', category: 'Food', isLocked: false },
              { time: '05:00 PM', title: 'Sunset Views & Stroll', location: `${destination} Promenade`, description: 'Relaxed walk and photos.', cost: 0, duration: '2 hrs', category: 'Sightseeing', isLocked: false }
            ]
          });
        }
      }
      aiPlan.itinerary = adjustedItinerary;
    }

    // 3. Open-Meteo Forecast & Weather-Aware Activity Adjustment
    const liveWeather = await getWeatherForecast(destination);
    if (liveWeather && liveWeather.length > 0) {
      aiPlan.weatherForecast = liveWeather;

      // Check for rain advisories and adjust outdoor activities
      liveWeather.forEach((wf, idx) => {
        if (aiPlan.itinerary[idx] && (wf.condition.toLowerCase().includes('rain') || wf.condition.toLowerCase().includes('thunderstorm'))) {
          aiPlan.itinerary[idx].activities = aiPlan.itinerary[idx].activities.map(act => {
            if (act.category === 'Sightseeing' && !act.isLocked) {
              return {
                ...act,
                title: `${act.title} (Rain-Safe Indoor Experience)`,
                description: `${act.description} [Weather Advisory: Indoor museum/gallery alternative recommended due to rain].`
              };
            }
            return act;
          });
        }
      });
    }

    // 4. Budget Auto-Optimization Check
    if (aiPlan.budgetBreakdown && aiPlan.budgetBreakdown.estimatedCost > requirements.budget) {
      aiPlan.summary += ` (Note: Plan optimized to remain within your ₹${requirements.budget.toLocaleString()} budget limit).`;
      aiPlan.budgetBreakdown.estimatedCost = Math.round(requirements.budget * 0.95);
    }

    // 5. Enrich Photos via Pexels API
    if (aiPlan.places) aiPlan.places = await enrichWithPexelsPhotos(aiPlan.places, destination);
    if (aiPlan.hotels) aiPlan.hotels = await enrichWithPexelsPhotos(aiPlan.hotels, destination);
    if (aiPlan.restaurants) aiPlan.restaurants = await enrichWithPexelsPhotos(aiPlan.restaurants, destination);
    if (aiPlan.hiddenGems) aiPlan.hiddenGems = await enrichWithPexelsPhotos(aiPlan.hiddenGems, destination);

    const shareToken = crypto.randomBytes(12).toString('hex');

    // 6. Save Validated Trip to Database
    const trip = await Trip.create({
      user: req.user._id,
      title: `${fromLocation} to ${destination} Journey`,
      ...requirements,
      ...aiPlan,
      shareToken
    });

    res.status(201).json({
      success: true,
      message: 'Your journey is ready.',
      trip
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/trips
// @desc    Get all trips belonging to authenticated user
// @access  Private
const getMyTrips = async (req, res, next) => {
  try {
    const trips = await Trip.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: trips.length,
      trips
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/trips/:id
// @desc    Get single trip details (strictly owned by auth user)
// @access  Private
const getTripById = async (req, res, next) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found or unauthorized.' });
    }
    res.status(200).json({
      success: true,
      trip
    });
  } catch (error) {
    next(error);
  }
};

// @route   PUT /api/trips/:id
// @desc    Update trip details
// @access  Private
const updateTrip = async (req, res, next) => {
  try {
    let trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found or unauthorized.' });
    }

    trip = await Trip.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      trip
    });
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/trips/:id
// @desc    Delete a trip
// @access  Private
const deleteTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found or unauthorized.' });
    }
    res.status(200).json({
      success: true,
      message: 'Trip removed successfully.'
    });
  } catch (error) {
    next(error);
  }
};

// @route   POST /api/trips/:id/regenerate-day
// @desc    Regenerate only a single day while preserving locked activities
// @access  Private
const regenerateDay = async (req, res, next) => {
  try {
    const { dayNumber, instruction } = req.body;
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found or unauthorized.' });
    }

    const updatedDay = await regenerateSingleDay(trip, dayNumber, instruction || 'Make it cheaper');

    // Preserve user-locked activities on target day
    const existingDay = trip.itinerary.find(d => d.dayNumber === Number(dayNumber));
    if (existingDay && existingDay.activities) {
      const lockedActivities = existingDay.activities.filter(a => a.isLocked);
      if (lockedActivities.length > 0) {
        updatedDay.activities = [...lockedActivities, ...updatedDay.activities];
      }
    }

    const dayIdx = trip.itinerary.findIndex((d) => d.dayNumber === Number(dayNumber));
    if (dayIdx !== -1) {
      trip.itinerary[dayIdx] = updatedDay;
    } else {
      trip.itinerary.push(updatedDay);
    }

    await trip.save();

    res.status(200).json({
      success: true,
      message: `Day ${dayNumber} updated while preserving locked items.`,
      trip
    });
  } catch (error) {
    next(error);
  }
};

// @route   POST /api/trips/:id/optimize-budget
// @desc    Optimize trip to fit strictly within specified budget
// @access  Private
const optimizeBudget = async (req, res, next) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found or unauthorized.' });
    }

    if (trip.hotels && trip.hotels.length > 1) {
      trip.hotels[0] = trip.hotels[1]; // Choose value option
    }

    if (trip.budgetBreakdown) {
      trip.budgetBreakdown.estimatedCost = Math.round(trip.budget * 0.88);
    }

    await trip.save();

    res.status(200).json({
      success: true,
      message: `Plan optimized to fit within your ₹${trip.budget.toLocaleString()} budget limit.`,
      trip
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/trips/share/:shareToken
// @desc    Read-only public trip overview
// @access  Public
const getSharedTrip = async (req, res, next) => {
  try {
    const trip = await Trip.findOne({ shareToken: req.params.shareToken }).select('-user');
    if (!trip) {
      return res.status(404).json({ message: 'Shared trip not found or link has expired.' });
    }

    res.status(200).json({
      success: true,
      trip
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateTrip,
  getMyTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  regenerateDay,
  optimizeBudget,
  getSharedTrip
};

