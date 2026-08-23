/**
 * Client Application Constants & Options
 */

export const TRAVELER_TYPES = [
  { id: 'solo', label: 'Solo Traveler', icon: 'User', desc: 'Independent exploration & flexibility' },
  { id: 'couple', label: 'Couple', icon: 'Heart', desc: 'Romantic getaways & scenic dining' },
  { id: 'family', label: 'Family', icon: 'Users', desc: 'Kid-friendly activities & spacious stays' },
  { id: 'friends', label: 'Friends Group', icon: 'UserPlus', desc: 'Group fun, nightlife & adventure' }
];

export const BUDGET_TIERS = [
  { id: 'budget', label: 'Budget', desc: 'Hostels, public transport & street food' },
  { id: 'moderate', label: 'Moderate', desc: '3-star hotels, cabs & comfortable dining' },
  { id: 'luxury', label: 'Luxury', desc: '5-star resorts, private flights & fine dining' }
];

export const TRAVEL_INTERESTS = [
  'Beaches & Seas', 'Historic Forts', 'Local Food & Cafes',
  'Nature & Hiking', 'Shopping & Markets', 'Nightlife & Bars',
  'Water Sports', 'Museums & Art', 'Relaxation & Spa'
];

export const DEFAULT_IMAGES = {
  destination: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop',
  hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop',
  restaurant: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop',
  place: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop'
};
