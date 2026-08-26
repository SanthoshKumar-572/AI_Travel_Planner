const crypto = require('crypto');
const Trip = require('../models/Trip');
const { generateAITripPlan, regenerateSingleDay } = require('../services/ai/geminiService');
const { getWeatherForecast } = require('../services/weatherService');
const { enrichPlacesWithPhotos, enrichItineraryWithPhotos } = require('../services/placesService');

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

// Helper to build 3 deterministic plan variants (Best, Average, Budget) from 1 AI Core Plan
const buildTripVariants = (aiPlan, requirements) => {
  const durationDays = requirements.durationDays || 3;
  const durationNights = requirements.durationNights || Math.max(0, durationDays - 1);

  const baseCategories = aiPlan.budgetBreakdown?.categories || {};

  const baseHotel = baseCategories.hotel || 8000;
  const baseTransport = baseCategories.transportation || 5500;
  const baseFood = baseCategories.food || 4000;
  const baseActivities = baseCategories.activities || 4500;
  const baseLocal = baseCategories.localTransport || 1000;
  const baseShopping = baseCategories.shopping || 1200;
  const baseOther = baseCategories.other || 800;

  // 1. Average Plan (RECOMMENDED Default: Standard Comfort & Cost)
  const avgCost = Math.round(baseHotel + baseTransport + baseFood + baseActivities + baseLocal + baseShopping + baseOther);
  const averagePlan = {
    name: 'Average Plan',
    tagline: 'Best balance of comfort & cost',
    estimatedCost: avgCost,
    features: [
      'Standard & comfortable hotel stay',
      'Standard transport options',
      'Essential sightseeing & dining highlights',
      'Balanced travel pace'
    ],
    budgetBreakdown: {
      totalBudget: avgCost,
      estimatedCost: avgCost,
      categories: {
        hotel: baseHotel,
        transportation: baseTransport,
        food: baseFood,
        activities: baseActivities,
        localTransport: baseLocal,
        shopping: baseShopping,
        other: baseOther
      }
    },
    hotel: aiPlan.hotels?.[0] || { name: `${requirements.destination} Standard Hotel`, pricePerNight: Math.round(baseHotel / Math.max(1, durationNights)), totalPrice: baseHotel },
    transportation: aiPlan.transportOptions?.[0] || { type: requirements.transportPreference, price: baseTransport }
  };

  // 2. Best Plan (⭐ Best: Premium Comfort & Experience)
  const bestHotel = Math.round(baseHotel * 1.45);
  const bestTransport = Math.round(baseTransport * 1.35);
  const bestFood = Math.round(baseFood * 1.30);
  const bestActivities = Math.round(baseActivities * 1.35);
  const bestLocal = Math.round(baseLocal * 1.25);
  const bestShopping = Math.round(baseShopping * 1.40);
  const bestOther = Math.round(baseOther * 1.25);
  const bestCost = Math.round(bestHotel + bestTransport + bestFood + bestActivities + bestLocal + bestShopping + bestOther);

  const bestPlan = {
    name: 'Best Plan',
    tagline: 'Best comfort & premium experience',
    estimatedCost: bestCost,
    features: [
      'Premium & resort hotel stays with top amenities',
      'Private cab or faster transport options',
      'Top-tier dining experiences & popular cafes',
      'Full activities & guided experience options'
    ],
    budgetBreakdown: {
      totalBudget: bestCost,
      estimatedCost: bestCost,
      categories: {
        hotel: bestHotel,
        transportation: bestTransport,
        food: bestFood,
        activities: bestActivities,
        localTransport: bestLocal,
        shopping: bestShopping,
        other: bestOther
      }
    },
    hotel: {
      name: aiPlan.hotels?.[1]?.name || `${requirements.destination} Premium Resort & Spa`,
      rating: 4.8,
      pricePerNight: Math.round(bestHotel / Math.max(1, durationNights)),
      totalPrice: bestHotel,
      badge: 'Premium Choice'
    },
    transportation: {
      type: requirements.transportPreference === 'Flight' ? 'Flight (Premium Flex)' : 'Private AC Cab / Express Train',
      price: bestTransport,
      duration: 'Fastest Transit'
    }
  };

  // 3. Budget-Friendly Plan (💰 Budget: Affordable & Economical)
  const budgetHotel = Math.round(baseHotel * 0.60);
  const budgetTransport = Math.round(baseTransport * 0.65);
  const budgetFood = Math.round(baseFood * 0.70);
  const budgetActivities = Math.round(baseActivities * 0.60);
  const budgetLocal = Math.round(baseLocal * 0.70);
  const budgetShopping = Math.round(baseShopping * 0.50);
  const budgetOther = Math.round(baseOther * 0.50);
  const budgetCost = Math.round(budgetHotel + budgetTransport + budgetFood + budgetActivities + budgetLocal + budgetShopping + budgetOther);

  const budgetPlan = {
    name: 'Budget-Friendly Plan',
    tagline: 'Save money while enjoying the trip',
    estimatedCost: budgetCost,
    features: [
      'Clean, cozy & affordable accommodations',
      'Economical transport (Train / Bus / Shared Transit)',
      'Great local food stalls & budget dining',
      'Focus on free viewpoints, nature & essential spots'
    ],
    budgetBreakdown: {
      totalBudget: budgetCost,
      estimatedCost: budgetCost,
      categories: {
        hotel: budgetHotel,
        transportation: budgetTransport,
        food: budgetFood,
        activities: budgetActivities,
        localTransport: budgetLocal,
        shopping: budgetShopping,
        other: budgetOther
      }
    },
    hotel: {
      name: `${requirements.destination} Value Stay & Inn`,
      rating: 4.2,
      pricePerNight: Math.round(budgetHotel / Math.max(1, durationNights)),
      totalPrice: budgetHotel,
      badge: 'Budget Friendly'
    },
    transportation: {
      type: requirements.transportPreference === 'Flight' ? 'Economy Flight' : 'Standard Express Train / Bus',
      price: budgetTransport,
      duration: 'Standard Route'
    }
  };

  return {
    best: bestPlan,
    average: averagePlan,
    budget: budgetPlan
  };
};

// @route   POST /api/trips/generate
// @desc    Generate personalized AI trip with 3 plan variants (ONE AI API CALL)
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
      budget: budget ? Number(budget) : 0,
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

    // 1. Generate AI Reasoning / Core Plan (Called ONLY ONCE)
    const aiPlan = await generateAITripPlan(requirements);

    // Calculate baseline estimated cost
    let estimatedTotal = aiPlan.budgetBreakdown?.estimatedCost;
    if (!estimatedTotal || estimatedTotal <= 0) {
      const cats = aiPlan.budgetBreakdown?.categories || {};
      estimatedTotal = (cats.hotel || 0) + (cats.transportation || 0) + (cats.food || 0) + (cats.activities || 0) + (cats.localTransport || 0) + (cats.shopping || 0) + (cats.other || 0);
    }
    if (!estimatedTotal || estimatedTotal <= 0) {
      estimatedTotal = 25000;
    }
    
    if (!aiPlan.budgetBreakdown) aiPlan.budgetBreakdown = {};
    aiPlan.budgetBreakdown.estimatedCost = estimatedTotal;

    // 2. Build 3 Plan Variants Deterministically (NO EXTRA AI CALLS)
    const plans = buildTripVariants(aiPlan, requirements);

    // 3. Enforce Strict Day Count Logic (Pipeline Validation)
    if (!aiPlan.itinerary || aiPlan.itinerary.length !== durationDays) {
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

    // 4. Weather Forecast & Photo Enrichment
    const liveWeather = await getWeatherForecast(destination);
    if (liveWeather && liveWeather.length > 0) {
      aiPlan.weatherForecast = liveWeather;
    }

    if (aiPlan.places) aiPlan.places = await enrichPlacesWithPhotos(aiPlan.places, destination);
    if (aiPlan.hotels) aiPlan.hotels = await enrichPlacesWithPhotos(aiPlan.hotels, destination);
    if (aiPlan.restaurants) aiPlan.restaurants = await enrichPlacesWithPhotos(aiPlan.restaurants, destination);
    if (aiPlan.itinerary) aiPlan.itinerary = await enrichItineraryWithPhotos(aiPlan.itinerary, destination);

    const shareToken = crypto.randomBytes(12).toString('hex');

    // 5. Respect initial budget selection option
    let selectedPlan = 'average';
    if (requirements.budgetTier === 'Budget') {
      selectedPlan = 'budget';
    } else if (requirements.budgetTier === 'Premium' || requirements.budgetTier === 'Luxury') {
      selectedPlan = 'best';
    }

    const chosenVariant = plans[selectedPlan] || plans.average;
    const finalBudget = (requirements.budget && requirements.budget > 0) ? requirements.budget : chosenVariant.estimatedCost;

    // Save Validated Trip with 3 Plan Variants
    const trip = await Trip.create({
      user: req.user._id,
      title: `${fromLocation} to ${destination} Journey`,
      ...requirements,
      selectedPlan,
      plans: plans,
      budget: finalBudget,
      budgetBreakdown: chosenVariant.budgetBreakdown,
      ...aiPlan,
      shareToken
    });

    res.status(201).json({
      success: true,
      message: 'Your journey and 3 plan options are ready.',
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

    // Ensure plans variants exist and contain valid costs
    if (!trip.plans || !trip.plans.average || !trip.plans.average.estimatedCost) {
      const variants = buildTripVariants(trip, trip);
      trip.plans = variants;
      await trip.save();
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
// @desc    Optimize trip to fit strictly within specified target budget (DETERMINISTIC BACKEND LOGIC - NO AI API CALL)
// @access  Private
const optimizeBudget = async (req, res, next) => {
  try {
    const { targetBudget, budget } = req.body;
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found or unauthorized.' });
    }

    const target = Number(targetBudget || budget);
    if (!target || isNaN(target) || target <= 0) {
      return res.status(400).json({ message: 'Please enter a valid positive target budget amount.' });
    }

    const currentCost = trip.budgetBreakdown?.estimatedCost || trip.budget || 25000;

    // Validation 1: Target budget higher than or equal to current estimated cost
    if (target >= currentCost) {
      return res.status(400).json({
        message: 'Your target budget is already higher than or equal to the current estimated cost. Your existing plan already fits within your target.'
      });
    }

    // Validation 2: Target budget lower than realistically possible
    const minThreshold = Math.max(3000, (trip.durationDays || 3) * 500 * (trip.travelersCount || 1));
    if (target < minThreshold) {
      return res.status(400).json({
        message: `This budget (₹${target.toLocaleString()}) is too low for the selected destination (${trip.destination}) and travel dates. Please increase your target budget.`
      });
    }

    // Deterministic Budget Optimization Algorithm (No AI tokens consumed)
    const ratio = target / currentCost;
    const cats = trip.budgetBreakdown?.categories || {};

    let hotelCost = Math.round((cats.hotel || (currentCost * 0.35)) * ratio);
    let transportCost = Math.round((cats.transportation || (currentCost * 0.20)) * ratio);
    let foodCost = Math.round((cats.food || (currentCost * 0.25)) * ratio);
    let activitiesCost = Math.round((cats.activities || (currentCost * 0.12)) * ratio);
    let localTransport = Math.round((cats.localTransport || (currentCost * 0.04)) * ratio);
    let shoppingCost = Math.round((cats.shopping || (currentCost * 0.03)) * ratio);
    let otherCost = Math.round((cats.other || (currentCost * 0.01)) * ratio);

    let sum = hotelCost + transportCost + foodCost + activitiesCost + localTransport + shoppingCost + otherCost;

    // Strict Rule: Final Total Cost MUST be <= target
    if (sum > target) {
      const diff = sum - target;
      hotelCost = Math.max(0, hotelCost - diff);
      sum = target;
    }

    // Update Hotel selections to match optimized budget
    if (trip.hotels && trip.hotels.length > 0) {
      if (trip.hotels.length > 1) {
        const valueHotel = trip.hotels[1];
        trip.hotels[0] = {
          ...valueHotel,
          pricePerNight: Math.round(hotelCost / Math.max(1, trip.durationNights)),
          totalPrice: hotelCost,
          badge: 'Budget Optimized Choice'
        };
      } else {
        trip.hotels[0].pricePerNight = Math.round(hotelCost / Math.max(1, trip.durationNights));
        trip.hotels[0].totalPrice = hotelCost;
        trip.hotels[0].badge = 'Budget Optimized';
      }
    }

    // Update Transport selection to match optimized budget
    if (trip.transportOptions && trip.transportOptions.length > 0) {
      trip.transportOptions[0].price = transportCost;
      if (trip.transportOptions.length > 1) {
        trip.transportOptions[1].isBest = true;
        trip.transportOptions[0].isBest = false;
      }
    }

    // Scale itinerary activity & food costs proportionally
    if (trip.itinerary && trip.itinerary.length > 0) {
      let totalActivitiesCount = 0;
      trip.itinerary.forEach(d => {
        if (d.activities) totalActivitiesCount += d.activities.length;
      });

      const avgActCost = Math.round(activitiesCost / Math.max(1, totalActivitiesCount));
      const avgFoodCost = Math.round(foodCost / Math.max(1, trip.durationDays * 2));

      trip.itinerary.forEach(day => {
        if (day.activities) {
          day.activities.forEach(act => {
            if (act.category === 'Food') {
              act.cost = avgFoodCost;
            } else if (act.category === 'Activities' || act.category === 'Sightseeing') {
              act.cost = Math.min(act.cost, avgActCost);
            }
          });
        }
      });
    }

    const previousCost = currentCost;
    trip.budget = target;
    trip.budgetBreakdown = {
      totalBudget: target,
      estimatedCost: target,
      categories: {
        hotel: hotelCost,
        transportation: transportCost,
        food: foodCost,
        activities: activitiesCost,
        localTransport,
        shopping: shoppingCost,
        other: otherCost
      }
    };

    await trip.save();

    res.status(200).json({
      success: true,
      message: `Trip optimized successfully to fit within ₹${target.toLocaleString()}!`,
      previousCost,
      newCost: target,
      savings: previousCost - target,
      trip
    });
  } catch (error) {
    next(error);
  }
};

// @route   POST /api/trips/:id/select-plan
// @desc    Switch active plan between Best, Average, and Budget-Friendly (NO AI CALL)
// @access  Private
const selectPlan = async (req, res, next) => {
  try {
    const { selectedPlan } = req.body;
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found or unauthorized.' });
    }

    if (!['best', 'average', 'budget'].includes(selectedPlan)) {
      return res.status(400).json({ message: 'Invalid plan selection. Choose best, average, or budget.' });
    }

    // Ensure plans object exists on trip
    if (!trip.plans || !trip.plans[selectedPlan]) {
      const variants = buildTripVariants(trip, trip);
      trip.plans = variants;
    }

    const chosenVariant = trip.plans[selectedPlan];
    
    trip.selectedPlan = selectedPlan;
    trip.budget = chosenVariant.estimatedCost;
    trip.budgetBreakdown = chosenVariant.budgetBreakdown;

    // Update primary hotel & transport display to match chosen variant
    if (chosenVariant.hotel && trip.hotels && trip.hotels.length > 0) {
      trip.hotels[0] = {
        ...trip.hotels[0],
        name: chosenVariant.hotel.name || trip.hotels[0].name,
        totalPrice: chosenVariant.hotel.totalPrice || trip.hotels[0].totalPrice,
        pricePerNight: chosenVariant.hotel.pricePerNight || trip.hotels[0].pricePerNight,
        badge: chosenVariant.hotel.badge || 'Selected Choice'
      };
    }

    if (chosenVariant.transportation && trip.transportOptions && trip.transportOptions.length > 0) {
      trip.transportOptions[0] = {
        ...trip.transportOptions[0],
        type: chosenVariant.transportation.type || trip.transportOptions[0].type,
        price: chosenVariant.transportation.price || trip.transportOptions[0].price
      };
    }

    await trip.save();

    res.status(200).json({
      success: true,
      message: `Active plan switched to ${chosenVariant.name}.`,
      selectedPlan,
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
  selectPlan,
  getSharedTrip
};

