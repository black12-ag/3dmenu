/**
 * Dynamic Restaurant Name Generator
 * Generates unique, context-appropriate establishment names
 */

// Restaurant name prefixes (adjectives/descriptors)
const prefixes = [
  'Golden', 'Royal', 'Grand', 'Majestic', 'Noble', 'Imperial', 'Serene', 'Elegant',
  'Premier', 'Luxe', 'Stellar', 'Azure', 'Crystal', 'Diamond', 'Velvet', 'Sapphire',
  'Radiant', 'Brilliant', 'Sunrise', 'Sunset', 'Moonlight', 'Starlight', 'Harmony',
  'Paradise', 'Oasis', 'Haven', 'Zenith', 'Summit', 'Vista', 'Horizon', 'Aurora'
];

// Restaurant name core words
const coreNames = [
  'Palate', 'Table', 'Kitchen', 'Bistro', 'Brasserie', 'Terrace', 'Garden',
  'Lounge', 'Grill', 'Flame', 'Spice', 'Feast', 'Harvest', 'Grove', 'Meadow',
  'Brook', 'Stone', 'Oak', 'Willow', 'Cedar', 'Maple', 'Pine', 'River', 'Lake',
  'Cloud', 'Sky', 'Star', 'Moon', 'Sun', 'Harbor', 'Cove', 'Bay'
];

// Restaurant suffixes (establishment types)
const suffixes = [
  'Restaurant', 'Cafe', 'Kitchen', 'Bistro', 'Grill', 'House', 'Place',
  'Lounge', 'Eatery', 'Dining', 'Table', 'Room', 'Terrace', 'Bar & Grill'
];

// Amharic translations for common restaurant terms
const amharicNames: { [key: string]: string } = {
  'Golden Palate': 'ወርቃማ ምግብ ቤት',
  'Royal Kitchen': 'ንጉሳዊ ማብሰያ',
  'Grand Bistro': 'ግራንድ ቢስትሮ',
  'Majestic Table': 'ግርማ ሞገስ ጠረጴዛ',
  'Crystal Garden': 'ክሪስታል የአትክልት ስፍራ',
  'Sunrise Lounge': 'የፀሐይ መውጫ ላውንጅ',
  'Harmony Grill': 'ሃርሞኒ ግሪል',
  'Azure Terrace': 'ሰማያዊ በረንዳ',
  'Stellar Feast': 'ኮከብ ግብዣ',
  'Paradise Kitchen': 'ገነት ማብሰያ',
  'default': 'ምርጥ ምግብ ቤት'
};

// Storage key for persistence
const RESTAURANT_NAME_KEY = '3dmenu_restaurant_name';

// Type for restaurant name object
export interface RestaurantName {
  name: string;
  nameAm: string;
  tagline: string;
  taglineAm: string;
}

// Generate a random restaurant name
const generateName = (): RestaurantName => {
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const core = coreNames[Math.floor(Math.random() * coreNames.length)];
  const suffix = suffixes[Math.floor(Math.random() * suffixes.length)];
  
  // Create different name patterns
  const patterns = [
    `${prefix} ${core}`,
    `The ${prefix} ${core}`,
    `${prefix} ${suffix}`,
    `${core} ${suffix}`,
    `The ${core} ${suffix}`,
  ];
  
  const name = patterns[Math.floor(Math.random() * patterns.length)];
  
  // Get Amharic translation or default
  const nameAm = amharicNames[name] || amharicNames['default'];
  
  // Generate taglines
  const taglines = [
    'Premium Dining Experience',
    'Where Taste Meets Excellence',
    'Culinary Excellence Since 2020',
    'Savor Every Moment',
    'A Feast for Your Senses',
    'Distinguished Dining',
    'Exceptional Flavors Await',
    'Your Taste, Our Passion'
  ];
  
  const tagline = taglines[Math.floor(Math.random() * taglines.length)];
  const taglineAm = 'ልዩ የምግብ ልምድ';
  
  return { name, nameAm, tagline, taglineAm };
};

// Get or create restaurant name (persisted)
export const getRestaurantName = (): RestaurantName => {
  try {
    const savedName = localStorage.getItem(RESTAURANT_NAME_KEY);
    if (savedName) {
      return JSON.parse(savedName);
    }
  } catch (error) {
    console.error('Error loading restaurant name:', error);
  }
  
  // Generate new name and save
  const newName = generateName();
  try {
    localStorage.setItem(RESTAURANT_NAME_KEY, JSON.stringify(newName));
  } catch (error) {
    console.error('Error saving restaurant name:', error);
  }
  
  return newName;
};

// Force regenerate restaurant name
export const regenerateRestaurantName = (): RestaurantName => {
  const newName = generateName();
  try {
    localStorage.setItem(RESTAURANT_NAME_KEY, JSON.stringify(newName));
  } catch (error) {
    console.error('Error saving restaurant name:', error);
  }
  return newName;
};

// Default restaurant info (fallback)
export const defaultRestaurant: RestaurantName = {
  name: 'Stellar Bistro',
  nameAm: 'ስቴላር ቢስትሮ',
  tagline: 'Premium Fast Food Experience',
  taglineAm: 'ልዩ ፈጣን ምግብ ልምድ'
};

export default getRestaurantName;
