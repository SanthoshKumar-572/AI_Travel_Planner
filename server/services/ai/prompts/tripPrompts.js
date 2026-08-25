/**
 * AI Prompt Templates and Production Planning Engine for TripWise AI
 */

const buildTripPlanPrompt = (requirements) => {
  const budgetStr = requirements.budget && requirements.budget > 0 
    ? `Total Target Budget: ₹${requirements.budget}`
    : `Calculate estimated costs automatically in INR (₹) based on standard pricing for transport, hotel stay, food, and activities.`;

  return `
  You are an expert full-stack travel planner AI for TripWise AI.
  Create a complete, realistic, human-sounding travel plan in JSON format based on these EXACT requirements:
  From: ${requirements.fromLocation}
  Destination: ${requirements.destination}
  Dates: ${requirements.startDate} to ${requirements.endDate} (${requirements.durationDays} Days / ${requirements.durationNights} Nights)
  Travelers: ${requirements.travelersCount} (${requirements.travelerType})
  ${budgetStr}
  Transport Preference: ${requirements.transportPreference}
  Hotel Preference: ${requirements.hotelPreference}
  Food Preference: ${requirements.foodPreference}
  Interests: ${requirements.interests?.join(', ')}
  Travel Pace: ${requirements.travelPace}
  Additional Requirements: ${requirements.additionalNotes}

  CRITICAL BUSINESS RULES YOU MUST ENFORCE:
  1. The "itinerary" array MUST contain EXACTLY ${requirements.durationDays} objects (Day 1 through Day ${requirements.durationDays}).
  2. Day 1 MUST be an Arrival Day: include transit from ${requirements.fromLocation} to ${requirements.destination}, check-in, rest, and relaxed dinner. Do NOT pack Day 1 with heavy sightseeing.
  3. Day ${requirements.durationDays} MUST be a Departure Day: include breakfast, checkout, souvenir shopping, and return journey to ${requirements.fromLocation}.
  4. Activity Density based on Pace:
     - Relaxed: 2-3 activities per day.
     - Balanced: 3-4 activities per day.
     - Packed: 4-5 activities per day.
  5. Prioritize selected interests (${requirements.interests?.join(', ')}) heavily in the scheduled activities.
  6. Calculate realistic estimated costs in INR (₹) based on real-world averages for transport, stay, food, and activities. Calculate a baseline estimated total cost.

  Return valid JSON matching this exact structure:
  {
    "summary": "String",
    "transportOptions": [{ "type": "String", "price": Number, "duration": "String", "departure": "String", "arrival": "String", "pros": "String", "cons": "String", "isBest": Boolean }],
    "hotels": [{ "name": "String", "rating": Number, "reviewsCount": Number, "location": "String", "pricePerNight": Number, "totalPrice": Number, "image": "String", "amenities": ["String"], "badge": "String", "distance": "String" }],
    "restaurants": [{ "name": "String", "rating": Number, "cuisine": "String", "priceRange": "String", "location": "String", "distance": "String", "openingHours": "String", "category": "String", "image": "String" }],
    "places": [{ "name": "String", "rating": Number, "description": "String", "entryFee": Number, "recommendedDuration": "String", "bestTime": "String", "distance": "String", "image": "String" }],
    "hiddenGems": [{ "name": "String", "rating": Number, "description": "String", "location": "String", "whySpecial": "String", "image": "String" }],
    "itinerary": [{ "dayNumber": Number, "title": "String", "activities": [{ "time": "String", "title": "String", "location": "String", "description": "String", "cost": Number, "duration": "String", "category": "String", "isLocked": Boolean }] }],
    "budgetBreakdown": { "totalBudget": Number, "estimatedCost": Number, "categories": { "transportation": Number, "hotel": Number, "food": Number, "activities": Number, "localTransport": Number, "shopping": Number, "other": Number } },
    "weatherForecast": [{ "day": "String", "date": "String", "tempHigh": Number, "tempLow": Number, "condition": "String", "icon": "String", "advisory": "String" }],
    "packingList": [{ "category": "String", "items": [{ "name": "String", "checked": Boolean }] }]
  }
  `;
};

const buildDayRegenerationPrompt = (trip, dayNumber, instruction) => {
  return `
  Regenerate Day ${dayNumber} for a trip from ${trip.fromLocation} to ${trip.destination} based on user feedback: "${instruction}".
  Keep existing locked activities intact if present.
  Return JSON matching:
  {
    "dayNumber": ${dayNumber},
    "title": "String",
    "activities": [{ "time": "String", "title": "String", "location": "String", "description": "String", "cost": Number, "duration": "String", "category": "String" }]
  }
  `;
};

const buildChatPrompt = (trip, userQuestion) => {
  return `
  You are TripWise AI Assistant. Answer in 2-3 friendly, human-sounding sentences based strictly on the current trip context.
  Trip Context: Destination: ${trip?.destination}, From: ${trip?.fromLocation}, Budget: ₹${trip?.budget}, Pace: ${trip?.travelPace}, Transport: ${trip?.transportPreference}, Food: ${trip?.foodPreference}.
  User question: "${userQuestion}"

  Return JSON: { "reply": "String" }
  `;
};

const { getLocationImage } = require('../../imageService');

/**
 * Production Rule-Based Planning Engine (Fallback & Business Rule Enforcer)
 */
const generateCuratedTripPlan = (requirements) => {
  const {
    fromLocation = 'Start',
    destination = 'Destination',
    durationDays = 3,
    budget,
    travelerType = 'Couple',
    travelersCount = 2,
    foodPreference = 'Local',
    hotelPreference = 'Standard',
    transportPreference = 'Train',
    interests = ['Nature'],
    travelPace = 'Balanced'
  } = requirements;

  const destName = destination;
  const days = Math.max(1, Number(durationDays) || 3);
  const nights = Math.max(0, days - 1);
  const numTravelers = Math.max(1, Number(travelersCount) || 2);

  // Baseline cost calculation when initial budget is not provided
  const perNightRate = hotelPreference.toLowerCase().includes('luxury') ? 5500 
    : hotelPreference.toLowerCase().includes('resort') || hotelPreference.toLowerCase().includes('boutique') ? 3800 
    : hotelPreference.toLowerCase().includes('budget') ? 1400 : 2500;
  
  const transportPerPerson = transportPreference.toLowerCase().includes('flight') ? 4200 
    : transportPreference.toLowerCase().includes('car') || transportPreference.toLowerCase().includes('drive') ? 2200 
    : transportPreference.toLowerCase().includes('bus') ? 900 : 1300;

  const calculatedHotelCost = perNightRate * Math.max(1, nights);
  const calculatedTransportCost = transportPerPerson * numTravelers;
  const calculatedFoodCost = 650 * numTravelers * days;
  const calculatedActivitiesCost = 350 * numTravelers * days;
  const calculatedShoppingCost = 1200;
  const calculatedOtherCost = 600;

  const baselineTotal = calculatedHotelCost + calculatedTransportCost + calculatedFoodCost + calculatedActivitiesCost + calculatedShoppingCost + calculatedOtherCost;
  const totalBudget = (budget && Number(budget) > 0) ? Number(budget) : baselineTotal;

  // Dynamic budget allocation matching user inputs & tier
  const hotelCost = (budget && Number(budget) > 0) ? Math.round(totalBudget * (hotelPreference.toLowerCase().includes('luxury') ? 0.45 : 0.35)) : calculatedHotelCost;
  const foodCost = (budget && Number(budget) > 0) ? Math.round(totalBudget * 0.25) : calculatedFoodCost;
  const transportCost = (budget && Number(budget) > 0) ? Math.round(totalBudget * 0.15) : calculatedTransportCost;
  const activitiesCost = (budget && Number(budget) > 0) ? Math.round(totalBudget * 0.10) : calculatedActivitiesCost;
  const shoppingCost = (budget && Number(budget) > 0) ? Math.round(totalBudget * 0.03) : calculatedShoppingCost;
  const otherCost = (budget && Number(budget) > 0) ? Math.round(totalBudget * 0.02) : calculatedOtherCost;

  const itinerary = [];
  const primaryInterest = interests?.[0] || 'Local Attractions';

  for (let i = 1; i <= days; i++) {
    if (i === 1) {
      // Day 1: Arrival Day Logic
      itinerary.push({
        dayNumber: 1,
        title: `Arrival & Gentle Exploration in ${destName}`,
        activities: [
          { time: '08:00 AM', title: `Transit via ${transportPreference} from ${fromLocation}`, location: `${fromLocation} Station`, description: `Board your ${transportPreference.toLowerCase()} towards ${destName}.`, cost: 0, duration: '4.5 hrs', category: 'Transport', isLocked: false },
          { time: '01:30 PM', title: 'Hotel Check-in & Refresh', location: `${destName} Stay`, description: `Check into your ${hotelPreference.toLowerCase()} accommodation and rest.`, cost: 0, duration: '1.5 hrs', category: 'Hotel', isLocked: false },
          { time: '03:30 PM', title: `Authentic ${foodPreference} Lunch`, location: `${destName} Local Eatery`, description: `Savor signature regional dishes.`, cost: Math.round(foodCost / (days * 2)), duration: '1 hr', category: 'Food', isLocked: false },
          { time: '05:30 PM', title: 'Evening Promenade Walk', location: `${destName} Town Center`, description: 'Relaxed orientation walk around central streets.', cost: 0, duration: '2 hrs', category: 'Sightseeing', isLocked: false },
          { time: '08:00 PM', title: 'Welcome Dinner', location: `${destName} Bistro`, description: 'Enjoy dinner to kick off your trip.', cost: Math.round(foodCost / (days * 2)), duration: '1.5 hrs', category: 'Food', isLocked: false }
        ]
      });
    } else if (i === days) {
      // Day N: Departure Day Logic
      itinerary.push({
        dayNumber: i,
        title: 'Souvenir Shopping & Return Journey',
        activities: [
          { time: '09:00 AM', title: 'Breakfast & Checkout', location: 'Hotel Restaurant', description: 'Pack up and enjoy breakfast.', cost: Math.round(foodCost / (days * 2)), duration: '1.5 hrs', category: 'Food', isLocked: false },
          { time: '11:00 AM', title: 'Handicraft & Souvenir Market', location: `${destName} Bazaar`, description: `Shop for local handicrafts and memories.`, cost: Math.round(shoppingCost / 2), duration: '2 hrs', category: 'Shopping', isLocked: false },
          { time: '02:00 PM', title: `Return ${transportPreference} to ${fromLocation}`, location: `${destName} Terminal`, description: `Depart ${destName} back home to ${fromLocation}.`, cost: 0, duration: '4 hrs', category: 'Transport', isLocked: false }
        ]
      });
    } else {
      // Full Intermediate Days: Travel Pace density tuning
      const isRelaxed = travelPace.toLowerCase().includes('relaxed');
      const isPacked = travelPace.toLowerCase().includes('packed');

      const dayActivities = [
        { time: '09:00 AM', title: `Morning ${primaryInterest} Tour`, location: `${destName} Landmark`, description: `Discover top-rated ${primaryInterest.toLowerCase()} spots in ${destName}.`, cost: Math.round(activitiesCost / days), duration: '3 hrs', category: 'Sightseeing', isLocked: false },
        { time: '01:00 PM', title: `${foodPreference} Special Lunch`, location: `${destName} Garden Restaurant`, description: 'Enjoy regional culinary specialties.', cost: Math.round(foodCost / (days * 2)), duration: '1.5 hrs', category: 'Food', isLocked: false }
      ];

      if (isPacked) {
        dayActivities.push({ time: '03:00 PM', title: 'Cultural Discovery Point', location: `${destName} Museum & Heritage`, description: 'Explore local heritage exhibits.', cost: 150, duration: '2 hrs', category: 'Sightseeing', isLocked: false });
        dayActivities.push({ time: '05:30 PM', title: 'Scenic Sunset Viewpoint', location: `${destName} Heights`, description: 'Panoramic viewpoint overlooking the valley/coast.', cost: 100, duration: '1.5 hrs', category: 'Sightseeing', isLocked: false });
      } else if (isRelaxed) {
        dayActivities.push({ time: '04:00 PM', title: 'Tea Lounge / Downtime', location: `${destName} Cafe`, description: 'Relaxed afternoon coffee or tea break.', cost: 200, duration: '1.5 hrs', category: 'Food', isLocked: false });
      } else { // Balanced
        dayActivities.push({ time: '03:30 PM', title: 'Scenic Viewpoint & Walk', location: `${destName} Ridge Point`, description: `Scenic nature walk tailored for ${travelerType.toLowerCase()} travelers.`, cost: 150, duration: '2 hrs', category: 'Sightseeing', isLocked: false });
      }

      dayActivities.push({ time: '08:00 PM', title: 'Dinner & Evening Leisure', location: `${destName} Center`, description: 'Casual evening stroll and dinner.', cost: Math.round(foodCost / (days * 2)), duration: '2 hrs', category: 'Food', isLocked: false });

      itinerary.push({
        dayNumber: i,
        title: `Exploring ${primaryInterest} & ${destName} Highlights (Day ${i})`,
        activities: dayActivities
      });
    }
  }

  const primaryTransport = transportPreference || 'Train';
  const transportOptions = [
    { type: primaryTransport, price: transportCost, duration: '4-5 hrs', departure: '08:00 AM', arrival: '01:00 PM', pros: `Direct ${primaryTransport.toLowerCase()} route`, cons: 'Fixed schedule', isBest: true },
    { type: primaryTransport === 'Flight' ? 'Train' : 'Private AC Cab', price: Math.round(transportCost * 1.4), duration: '3-4 hrs', departure: 'Flexible', arrival: 'Flexible', pros: 'Flexible departure time', cons: 'Higher cost', isBest: false }
  ];

  const hotelTier = hotelPreference || 'Standard';
  const hotels = [
    { name: `${destName} ${hotelTier} Hotel & Suites`, rating: 4.7, reviewsCount: 220, location: `${destName} Central`, pricePerNight: Math.round(hotelCost / Math.max(1, nights)), totalPrice: hotelCost, image: getLocationImage('hotel stay', 'hotel'), amenities: ['Wi-Fi', 'Breakfast', 'AC'], badge: `${hotelTier} Choice`, distance: '1.0 km from city center' },
    { name: `${destName} Vista Heritage Inn`, rating: 4.5, reviewsCount: 150, location: `${destName} West`, pricePerNight: Math.round((hotelCost * 0.8) / Math.max(1, nights)), totalPrice: Math.round(hotelCost * 0.8), image: getLocationImage('boutique hotel', 'hotel'), amenities: ['Wi-Fi', 'AC'], badge: 'Great Value', distance: '1.5 km from center' }
  ];

  const foodType = foodPreference || 'Local';
  const restaurants = [
    { name: `${destName} ${foodType} Kitchen`, rating: 4.7, cuisine: `${foodType} Specialties`, priceRange: '₹300 - ₹800', location: `${destName} Main St`, distance: '0.5 km', openingHours: '11:00 AM - 10:30 PM', category: `${foodType} Dining`, image: getLocationImage('restaurant food', 'food'), amenities: ['AC', 'Outdoor Seating'] },
    { name: `${destName} Spice Bistro`, rating: 4.5, cuisine: `${foodType} & Multi-Cuisine`, priceRange: '₹400 - ₹1,000', location: 'Market Road', distance: '1.2 km', openingHours: '12:00 PM - 11:00 PM', category: 'Popular', image: getLocationImage('bistro cafe', 'food') }
  ];

  const places = [
    { name: `${destName} Central Park & Viewpoint`, rating: 4.7, description: `Popular viewpoint and gardens in ${destName}.`, entryFee: 50, recommendedDuration: '2 hours', bestTime: 'Morning', distance: '2.0 km', image: getLocationImage(destName, 'place') },
    { name: `${destName} Heritage Site`, rating: 4.6, description: `Iconic heritage site showcasing culture of ${destName}.`, entryFee: 100, recommendedDuration: '1.5 hours', bestTime: 'Afternoon', distance: '3.5 km', image: getLocationImage(`${destName} fort`, 'place') }
  ];

  const hiddenGems = [
    { name: `Secret ${destName} Ridge`, rating: 4.9, description: `Quiet off-beat location away from main crowds.`, location: `${destName} North Ridge`, whySpecial: 'Peaceful atmosphere with unmatched valley views.', image: getLocationImage(`${destName} valley`, 'place') }
  ];

  const packingItems = [
    { name: 'Government ID & Travel Tickets', checked: true },
    { name: 'Wallet & Payment Cards/Cash', checked: true },
    { name: `${days}-Day Weather Outfits`, checked: false },
    { name: 'Mobile Phone & Power Bank', checked: false }
  ];

  if (interests.some(i => i.toLowerCase().includes('nature') || i.toLowerCase().includes('mountain') || i.toLowerCase().includes('trek'))) {
    packingItems.push({ name: 'Comfortable Walking / Trekking Shoes', checked: false });
    packingItems.push({ name: 'Reusable Water Bottle & Daypack', checked: false });
  }
  if (interests.some(i => i.toLowerCase().includes('beach'))) {
    packingItems.push({ name: 'Swimwear & Beach Towel', checked: false });
    packingItems.push({ name: 'Sunscreen SPF 50+', checked: false });
  }

  const estimatedCost = hotelCost + foodCost + transportCost + activitiesCost + shoppingCost + otherCost;

  return {
    summary: `Curated ${days}-day / ${nights}-night ${travelerType.toLowerCase()} journey from ${fromLocation} to ${destName} with a ₹${totalBudget.toLocaleString()} budget, prioritizing ${primaryInterest.toLowerCase()} and a ${travelPace.toLowerCase()} pace.`,
    transportOptions,
    hotels,
    restaurants,
    places,
    hiddenGems,
    itinerary,
    budgetBreakdown: {
      totalBudget,
      estimatedCost,
      categories: {
        transportation: transportCost,
        hotel: hotelCost,
        food: foodCost,
        activities: activitiesCost,
        localTransport: Math.round(totalBudget * 0.04),
        shopping: shoppingCost,
        other: otherCost
      }
    },
    packingList: [
      { category: 'Essentials', items: packingItems },
      { category: 'Personal Care', items: [{ name: 'Toiletries Kit', checked: false }, { name: 'First Aid & Meds', checked: false }] }
    ]
  };
};

module.exports = {
  buildTripPlanPrompt,
  buildDayRegenerationPrompt,
  buildChatPrompt,
  generateCuratedTripPlan
};

