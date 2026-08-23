/**
 * Image Service for TripWise AI
 * Dynamically resolves high-quality place & destination images based on location names and categories
 */

const DESTINATION_IMAGE_MAP = [
  { keywords: ['ooty', 'nilgiri', 'botanical'], url: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=800&auto=format&fit=crop' },
  { keywords: ['munnar', 'kerala', 'backwaters', 'wayanad', 'tea'], url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop' },
  { keywords: ['goa', 'beach', 'coast', 'shack', 'cove'], url: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop' },
  { keywords: ['jaipur', 'udaipur', 'fort', 'palace', 'rajasthan'], url: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&auto=format&fit=crop' },
  { keywords: ['manali', 'shimla', 'snow', 'himalaya', 'mountain'], url: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&auto=format&fit=crop' },
  { keywords: ['bangalore', 'bengaluru', 'city', 'tech'], url: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800&auto=format&fit=crop' },
  { keywords: ['rishikesh', 'river', 'rafting', 'ganga'], url: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&auto=format&fit=crop' },
  { keywords: ['hotel', 'resort', 'stay', 'villas', 'inn'], url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop' },
  { keywords: ['restaurant', 'food', 'bistro', 'cafe', 'dining', 'biryani'], url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop' }
];

const getLocationImage = (placeName, defaultCategory = 'destination') => {
  if (!placeName) {
    return 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop';
  }

  const query = placeName.toLowerCase();

  // Search keyword map
  for (const item of DESTINATION_IMAGE_MAP) {
    if (item.keywords.some(kw => query.includes(kw))) {
      return item.url;
    }
  }

  // Dynamic Unsplash / LoremFlickr fallback by location keyword
  const cleanKeyword = encodeURIComponent(placeName.trim().replace(/\s+/g, ','));
  return `https://loremflickr.com/800/600/${cleanKeyword}`;
};

module.exports = {
  getLocationImage
};
