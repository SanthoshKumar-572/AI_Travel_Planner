const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: true,
      default: 'My Personalized Trip'
    },
    fromLocation: {
      type: String,
      required: [true, 'Starting location is required']
    },
    destination: {
      type: String,
      required: [true, 'Destination is required']
    },
    startDate: {
      type: String,
      required: true
    },
    endDate: {
      type: String,
      required: true
    },
    durationDays: {
      type: Number,
      required: true,
      default: 5
    },
    durationNights: {
      type: Number,
      required: true,
      default: 4
    },
    travelerType: {
      type: String,
      enum: ['Solo', 'Couple', 'Family', 'Friends', 'Group'],
      default: 'Couple'
    },
    travelersCount: {
      type: Number,
      default: 2
    },
    adultsCount: {
      type: Number,
      default: 2
    },
    childrenCount: {
      type: Number,
      default: 0
    },
    budget: {
      type: Number,
      required: true,
      default: 30000
    },
    budgetType: {
      type: String,
      enum: ['Total', 'Per Person'],
      default: 'Total'
    },
    budgetTier: {
      type: String,
      enum: ['Budget', 'Comfortable', 'Premium', 'Luxury'],
      default: 'Comfortable'
    },
    transportPreference: {
      type: String,
      default: 'Train'
    },
    hotelPreference: {
      type: String,
      default: 'Standard'
    },
    hotelAmenities: [{ type: String }],
    foodPreference: {
      type: String,
      default: 'Vegetarian'
    },
    restaurantTypes: [{ type: String }],
    interests: [{ type: String }],
    travelPace: {
      type: String,
      enum: ['Relaxed', 'Balanced', 'Packed'],
      default: 'Balanced'
    },
    additionalNotes: { type: String, default: '' },
    
    // AI Generated Data payload
    summary: { type: String },
    transportOptions: [
      {
        type: { type: String },
        price: { type: Number },
        duration: { type: String },
        departure: { type: String },
        arrival: { type: String },
        pros: { type: String },
        cons: { type: String },
        isBest: { type: Boolean, default: false }
      }
    ],
    hotels: [
      {
        name: { type: String },
        rating: { type: Number },
        reviewsCount: { type: Number },
        location: { type: String },
        pricePerNight: { type: Number },
        totalPrice: { type: Number },
        image: { type: String },
        amenities: [{ type: String }],
        badge: { type: String },
        distance: { type: String }
      }
    ],
    restaurants: [
      {
        name: { type: String },
        rating: { type: Number },
        cuisine: { type: String },
        priceRange: { type: String },
        location: { type: String },
        distance: { type: String },
        openingHours: { type: String },
        category: { type: String },
        image: { type: String }
      }
    ],
    places: [
      {
        name: { type: String },
        rating: { type: Number },
        description: { type: String },
        entryFee: { type: Number },
        recommendedDuration: { type: String },
        bestTime: { type: String },
        distance: { type: String },
        image: { type: String }
      }
    ],
    hiddenGems: [
      {
        name: { type: String },
        rating: { type: Number },
        description: { type: String },
        location: { type: String },
        whySpecial: { type: String },
        image: { type: String }
      }
    ],
    itinerary: [
      {
        dayNumber: { type: Number },
        title: { type: String },
        activities: [
          {
            time: { type: String },
            title: { type: String },
            location: { type: String },
            description: { type: String },
            cost: { type: Number },
            duration: { type: String },
            category: { type: String }
          }
        ]
      }
    ],
    budgetBreakdown: {
      totalBudget: { type: Number },
      estimatedCost: { type: Number },
      categories: {
        transportation: { type: Number },
        hotel: { type: Number },
        food: { type: Number },
        activities: { type: Number },
        localTransport: { type: Number },
        shopping: { type: Number },
        other: { type: Number }
      }
    },
    weatherForecast: [
      {
        day: { type: String },
        date: { type: String },
        tempHigh: { type: Number },
        tempLow: { type: Number },
        condition: { type: String },
        icon: { type: String },
        advisory: { type: String }
      }
    ],
    packingList: [
      {
        category: { type: String },
        items: [
          {
            name: { type: String },
            checked: { type: Boolean, default: false }
          }
        ]
      }
    ],
    shareToken: {
      type: String,
      unique: true,
      sparse: true
    },
    selectedPlan: {
      type: String,
      enum: ['best', 'average', 'budget'],
      default: 'average'
    },
    plans: {
      best: {
        name: { type: String, default: 'Best Plan' },
        tagline: { type: String, default: 'Best comfort & premium experience' },
        estimatedCost: { type: Number },
        features: [{ type: String }],
        budgetBreakdown: { type: Object },
        hotel: { type: Object },
        transportation: { type: Object }
      },
      average: {
        name: { type: String, default: 'Average Plan' },
        tagline: { type: String, default: 'Best balance of comfort & cost' },
        estimatedCost: { type: Number },
        features: [{ type: String }],
        budgetBreakdown: { type: Object },
        hotel: { type: Object },
        transportation: { type: Object }
      },
      budget: {
        name: { type: String, default: 'Budget-Friendly Plan' },
        tagline: { type: String, default: 'Save money while enjoying the trip' },
        estimatedCost: { type: Number },
        features: [{ type: String }],
        budgetBreakdown: { type: Object },
        hotel: { type: Object },
        transportation: { type: Object }
      }
    }
  },
  {
    timestamps: true
  }
);

const Trip = mongoose.model('Trip', tripSchema);
module.exports = Trip;
