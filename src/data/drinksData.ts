export interface DrinkOption {
  id: string;
  name: string;
  nameAm: string;
  description: string;
  descriptionAm: string;
  price: number;
  image: string;
  category: 'soft-drinks' | 'juices' | 'smoothies' | 'coffee' | 'tea' | 'alcoholic';
  calories: number;
  sizes: {
    small: { price: number; calories: number };
    medium: { price: number; calories: number };
    large: { price: number; calories: number };
  };
  iceLevels: ('no-ice' | 'less-ice' | 'regular-ice' | 'extra-ice')[];
  sugarLevels: ('no-sugar' | 'less-sugar' | 'regular-sugar' | 'extra-sugar')[];
  addOns: {
    id: string;
    name: string;
    price: number;
    calories: number;
  }[];
  isPopular?: boolean;
  isNew?: boolean;
}

export const DRINK_CATEGORIES = [
  { id: 'all', name: 'All Drinks', nameAm: 'ሁሉም መጠጦች' },
  { id: 'soft-drinks', name: 'Soft Drinks', nameAm: 'ሶፍት ድሪንክስ' },
  { id: 'juices', name: 'Fresh Juices', nameAm: 'ጭማሪ መጠጦች' },
  { id: 'smoothies', name: 'Smoothies', nameAm: 'ስሙዚስ' },
  { id: 'coffee', name: 'Coffee', nameAm: 'ቡና' },
  { id: 'tea', name: 'Tea', nameAm: 'ሻይ' },
  { id: 'alcoholic', name: 'Alcoholic', nameAm: 'አልኮሆል' },
];

export const drinks: DrinkOption[] = [
  // Soft Drinks
  {
    id: 'coca-cola',
    name: 'Coca Cola',
    nameAm: 'ኮካ ኮላ',
    description: 'Classic refreshing cola with ice',
    descriptionAm: 'ከበረዶ ጋር ክላሲክ ኮካ ኮላ',
    price: 45,
    image: '/images/drinks-1.jpg',
    category: 'soft-drinks',
    calories: 140,
    sizes: {
      small: { price: 35, calories: 100 },
      medium: { price: 45, calories: 140 },
      large: { price: 55, calories: 200 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice', 'extra-ice'],
    sugarLevels: ['regular-sugar'],
    addOns: [
      { id: 'lemon', name: 'Lemon Slice', price: 5, calories: 2 },
      { id: 'mint', name: 'Fresh Mint', price: 8, calories: 1 },
    ],
    isPopular: true,
  },
  {
    id: 'sprite',
    name: 'Sprite',
    nameAm: 'ስፕራይት',
    description: 'Lemon-lime flavored refreshing soda',
    descriptionAm: 'ከሎሚ እና ላይም ጋር ንቁሃኛ ሶዳ',
    price: 45,
    image: '/images/drinks-2.jpg',
    category: 'soft-drinks',
    calories: 130,
    sizes: {
      small: { price: 35, calories: 90 },
      medium: { price: 45, calories: 130 },
      large: { price: 55, calories: 190 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice', 'extra-ice'],
    sugarLevels: ['regular-sugar'],
    addOns: [
      { id: 'lemon', name: 'Lemon Slice', price: 5, calories: 2 },
      { id: 'mint', name: 'Fresh Mint', price: 8, calories: 1 },
    ],
  },
  {
    id: 'fanta-orange',
    name: 'Fanta Orange',
    nameAm: 'ፋንታ ብርቱካን',
    description: 'Orange flavored carbonated drink',
    descriptionAm: 'የብርቱካን ሙቅ መጠጥ',
    price: 45,
    image: '/images/drinks-3.jpg',
    category: 'soft-drinks',
    calories: 150,
    sizes: {
      small: { price: 35, calories: 110 },
      medium: { price: 45, calories: 150 },
      large: { price: 55, calories: 210 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice', 'extra-ice'],
    sugarLevels: ['regular-sugar'],
    addOns: [
      { id: 'orange-slice', name: 'Orange Slice', price: 5, calories: 5 },
    ],
  },
  {
    id: 'ginger-ale',
    name: 'Ginger Ale',
    nameAm: 'ጂንጅር ኤል',
    description: 'Spicy ginger flavored soda',
    descriptionAm: 'የጂንጅር ሙቅ መጠጥ',
    price: 50,
    image: '/images/drinks-4.jpg',
    category: 'soft-drinks',
    calories: 120,
    sizes: {
      small: { price: 40, calories: 90 },
      medium: { price: 50, calories: 120 },
      large: { price: 60, calories: 170 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice', 'extra-ice'],
    sugarLevels: ['regular-sugar'],
    addOns: [
      { id: 'lime', name: 'Lime Slice', price: 5, calories: 2 },
    ],
  },
  
  // Fresh Juices
  {
    id: 'orange-juice',
    name: 'Fresh Orange Juice',
    nameAm: 'የብርቱካን ጭማሪ',
    description: '100% freshly squeezed orange juice',
    descriptionAm: '100% የተጠመቀ የብርቱካን ጭማሪ',
    price: 85,
    image: '/images/drinks-5.jpg',
    category: 'juices',
    calories: 110,
    sizes: {
      small: { price: 65, calories: 80 },
      medium: { price: 85, calories: 110 },
      large: { price: 105, calories: 150 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'ginger', name: 'Ginger Shot', price: 15, calories: 5 },
      { id: 'mint', name: 'Fresh Mint', price: 8, calories: 1 },
    ],
    isPopular: true,
  },
  {
    id: 'mango-juice',
    name: 'Fresh Mango Juice',
    nameAm: 'የማንጎ ጭማሪ',
    description: 'Sweet and creamy fresh mango juice',
    descriptionAm: 'ጣፋጭ እና ክሬሚ የሆነ የማንጎ ጭማሪ',
    price: 95,
    image: '/images/drinks-6.jpg',
    category: 'juices',
    calories: 130,
    sizes: {
      small: { price: 75, calories: 100 },
      medium: { price: 95, calories: 130 },
      large: { price: 115, calories: 170 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'ginger', name: 'Ginger Shot', price: 15, calories: 5 },
    ],
    isNew: true,
  },
  {
    id: 'avocado-juice',
    name: 'Avocado Juice',
    nameAm: 'የአቮካዶ ጭማሪ',
    description: 'Creamy avocado juice with milk',
    descriptionAm: 'ከወተት ጋር ክሬሚ የአቮካዶ ጭማሪ',
    price: 110,
    image: '/images/drinks-7.jpg',
    category: 'juices',
    calories: 180,
    sizes: {
      small: { price: 90, calories: 140 },
      medium: { price: 110, calories: 180 },
      large: { price: 130, calories: 240 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'honey', name: 'Honey', price: 20, calories: 60 },
      { id: 'chia', name: 'Chia Seeds', price: 25, calories: 30 },
    ],
    isPopular: true,
  },
  {
    id: 'mixed-fruit',
    name: 'Mixed Fruit Juice',
    nameAm: 'የተቀላቀለ ፍራፍሬ ጭማሪ',
    description: 'Blend of seasonal fresh fruits',
    descriptionAm: 'የሚያዝያ ጊዜ ፍራፍሬዎች ቅልቅል',
    price: 100,
    image: '/images/drinks-8.jpg',
    category: 'juices',
    calories: 140,
    sizes: {
      small: { price: 80, calories: 110 },
      medium: { price: 100, calories: 140 },
      large: { price: 120, calories: 190 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'ginger', name: 'Ginger Shot', price: 15, calories: 5 },
      { id: 'chia', name: 'Chia Seeds', price: 25, calories: 30 },
    ],
  },
  
  // Smoothies
  {
    id: 'strawberry-banana-smoothie',
    name: 'Strawberry Banana Smoothie',
    nameAm: 'የስትሮቤሪ እና ባናና ስሙዚ',
    description: 'Creamy blend of strawberries and banana',
    descriptionAm: 'የስትሮቤሪ እና ባናና ክሬሚ ቅልቅል',
    price: 130,
    image: '/images/drinks-1.jpg',
    category: 'smoothies',
    calories: 220,
    sizes: {
      small: { price: 110, calories: 170 },
      medium: { price: 130, calories: 220 },
      large: { price: 150, calories: 290 },
    },
    iceLevels: ['less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'protein', name: 'Protein Powder', price: 40, calories: 120 },
      { id: 'chia', name: 'Chia Seeds', price: 25, calories: 30 },
      { id: 'oats', name: 'Oats', price: 20, calories: 50 },
    ],
    isPopular: true,
  },
  {
    id: 'green-detox-smoothie',
    name: 'Green Detox Smoothie',
    nameAm: 'አረንጓዴ ስሙዚ',
    description: 'Spinach, kale, apple, and ginger blend',
    descriptionAm: 'የስፒናች፣ ካሌ፣ አፕል እና ጂንጅር ቅልቅል',
    price: 140,
    image: '/images/drinks-2.jpg',
    category: 'smoothies',
    calories: 150,
    sizes: {
      small: { price: 120, calories: 120 },
      medium: { price: 140, calories: 150 },
      large: { price: 160, calories: 200 },
    },
    iceLevels: ['less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar'],
    addOns: [
      { id: 'protein', name: 'Protein Powder', price: 40, calories: 120 },
      { id: 'chia', name: 'Chia Seeds', price: 25, calories: 30 },
      { id: 'spirulina', name: 'Spirulina', price: 35, calories: 20 },
    ],
    isNew: true,
  },
  {
    id: 'chocolate-peanut-smoothie',
    name: 'Chocolate Peanut Butter Smoothie',
    nameAm: 'የቸኮሌት እና ፒናት ብተር ስሙዚ',
    description: 'Rich chocolate with peanut butter',
    descriptionAm: 'በብስኩት ከፒናት ብተር ጋር ባለ ሀብታም ቸኮሌት',
    price: 145,
    image: '/images/drinks-3.jpg',
    category: 'smoothies',
    calories: 320,
    sizes: {
      small: { price: 125, calories: 260 },
      medium: { price: 145, calories: 320 },
      large: { price: 165, calories: 410 },
    },
    iceLevels: ['less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'protein', name: 'Protein Powder', price: 40, calories: 120 },
      { id: 'banana', name: 'Extra Banana', price: 15, calories: 90 },
    ],
  },
  
  // Coffee
  {
    id: 'espresso',
    name: 'Espresso',
    nameAm: 'ኤስፕሬሶ',
    description: 'Rich and bold single shot espresso',
    descriptionAm: 'ባለ ሀብታም እና ጠንካራ ኤስፕሬሶ',
    price: 55,
    image: '/images/drinks-4.jpg',
    category: 'coffee',
    calories: 5,
    sizes: {
      small: { price: 55, calories: 5 },
      medium: { price: 65, calories: 8 },
      large: { price: 75, calories: 12 },
    },
    iceLevels: ['no-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'extra-shot', name: 'Extra Shot', price: 25, calories: 5 },
      { id: 'vanilla', name: 'Vanilla Syrup', price: 15, calories: 20 },
      { id: 'caramel', name: 'Caramel Syrup', price: 15, calories: 25 },
      { id: 'hazelnut', name: 'Hazelnut Syrup', price: 15, calories: 25 },
    ],
    isPopular: true,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    nameAm: 'ካፑቺኖ',
    description: 'Espresso with steamed milk and foam',
    descriptionAm: 'ኤስፕሬሶ ከተነከረ ወተት እና ፎም ጋር',
    price: 85,
    image: '/images/drinks-5.jpg',
    category: 'coffee',
    calories: 120,
    sizes: {
      small: { price: 75, calories: 100 },
      medium: { price: 85, calories: 120 },
      large: { price: 95, calories: 150 },
    },
    iceLevels: ['no-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'extra-shot', name: 'Extra Shot', price: 25, calories: 5 },
      { id: 'vanilla', name: 'Vanilla Syrup', price: 15, calories: 20 },
      { id: 'caramel', name: 'Caramel Syrup', price: 15, calories: 25 },
      { id: 'cinnamon', name: 'Cinnamon', price: 5, calories: 0 },
    ],
    isPopular: true,
  },
  {
    id: 'latte',
    name: 'Cafe Latte',
    nameAm: 'ካፌ ላቴ',
    description: 'Espresso with lots of steamed milk',
    descriptionAm: 'ኤስፕሬሶ ከብዙ ተነከረ ወተት ጋር',
    price: 90,
    image: '/images/drinks-6.jpg',
    category: 'coffee',
    calories: 150,
    sizes: {
      small: { price: 80, calories: 120 },
      medium: { price: 90, calories: 150 },
      large: { price: 100, calories: 190 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'extra-shot', name: 'Extra Shot', price: 25, calories: 5 },
      { id: 'vanilla', name: 'Vanilla Syrup', price: 15, calories: 20 },
      { id: 'caramel', name: 'Caramel Syrup', price: 15, calories: 25 },
      { id: 'hazelnut', name: 'Hazelnut Syrup', price: 15, calories: 25 },
    ],
  },
  {
    id: 'iced-coffee',
    name: 'Iced Coffee',
    nameAm: 'ቀዝቃዛ ቡና',
    description: 'Chilled coffee over ice',
    descriptionAm: 'ከበረዶ ጋር የቀዘቀዘ ቡና',
    price: 80,
    image: '/images/drinks-7.jpg',
    category: 'coffee',
    calories: 60,
    sizes: {
      small: { price: 70, calories: 45 },
      medium: { price: 80, calories: 60 },
      large: { price: 90, calories: 80 },
    },
    iceLevels: ['less-ice', 'regular-ice', 'extra-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'extra-shot', name: 'Extra Shot', price: 25, calories: 5 },
      { id: 'vanilla', name: 'Vanilla Syrup', price: 15, calories: 20 },
      { id: 'milk', name: 'Extra Milk', price: 10, calories: 30 },
    ],
    isPopular: true,
  },
  {
    id: 'mocha',
    name: 'Cafe Mocha',
    nameAm: 'ካፌ ሞካ',
    description: 'Espresso with chocolate and steamed milk',
    descriptionAm: 'ኤስፕሬሶ ከቸኮሌት እና ተነከረ ወተት ጋር',
    price: 100,
    image: '/images/drinks-8.jpg',
    category: 'coffee',
    calories: 250,
    sizes: {
      small: { price: 90, calories: 200 },
      medium: { price: 100, calories: 250 },
      large: { price: 110, calories: 320 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'extra-shot', name: 'Extra Shot', price: 25, calories: 5 },
      { id: 'whipped-cream', name: 'Whipped Cream', price: 20, calories: 80 },
      { id: 'chocolate-drizzle', name: 'Chocolate Drizzle', price: 15, calories: 40 },
    ],
  },
  
  // Tea
  {
    id: 'black-tea',
    name: 'Black Tea',
    nameAm: 'ጥቁር ሻይ',
    description: 'Traditional Ethiopian black tea',
    descriptionAm: 'የኢትዮጵያ ባህላዊ ጥቁር ሻይ',
    price: 35,
    image: '/images/drinks-1.jpg',
    category: 'tea',
    calories: 2,
    sizes: {
      small: { price: 30, calories: 2 },
      medium: { price: 35, calories: 2 },
      large: { price: 40, calories: 3 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar', 'extra-sugar'],
    addOns: [
      { id: 'lemon', name: 'Lemon', price: 5, calories: 2 },
      { id: 'mint', name: 'Mint', price: 8, calories: 1 },
      { id: 'honey', name: 'Honey', price: 20, calories: 60 },
    ],
  },
  {
    id: 'green-tea',
    name: 'Green Tea',
    nameAm: 'አረንጓዴ ሻይ',
    description: 'Refreshing green tea with antioxidants',
    descriptionAm: 'ከአንቲኦክሳዳንቶች ጋር ንቁሃኛ አረንጓዴ ሻይ',
    price: 40,
    image: '/images/drinks-2.jpg',
    category: 'tea',
    calories: 0,
    sizes: {
      small: { price: 35, calories: 0 },
      medium: { price: 40, calories: 0 },
      large: { price: 45, calories: 0 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'lemon', name: 'Lemon', price: 5, calories: 2 },
      { id: 'mint', name: 'Mint', price: 8, calories: 1 },
      { id: 'honey', name: 'Honey', price: 20, calories: 60 },
      { id: 'ginger', name: 'Ginger', price: 10, calories: 3 },
    ],
    isPopular: true,
  },
  {
    id: 'chai-latte',
    name: 'Chai Latte',
    nameAm: 'ቻይ ላቴ',
    description: 'Spiced tea with steamed milk',
    descriptionAm: 'ከተቀመመ ቡና እና ተነከረ ወተት ጋር',
    price: 95,
    image: '/images/drinks-3.jpg',
    category: 'tea',
    calories: 180,
    sizes: {
      small: { price: 85, calories: 150 },
      medium: { price: 95, calories: 180 },
      large: { price: 105, calories: 220 },
    },
    iceLevels: ['no-ice', 'less-ice', 'regular-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar'],
    addOns: [
      { id: 'extra-spice', name: 'Extra Spice', price: 10, calories: 0 },
      { id: 'honey', name: 'Honey', price: 20, calories: 60 },
    ],
  },
  {
    id: 'iced-tea',
    name: 'Iced Tea',
    nameAm: 'ቀዝቃዛ ሻይ',
    description: 'Refreshing chilled tea with lemon',
    descriptionAm: 'ከሎሚ ጋር ንቁሃኛ የቀዘቀዘ ሻይ',
    price: 60,
    image: '/images/drinks-4.jpg',
    category: 'tea',
    calories: 45,
    sizes: {
      small: { price: 50, calories: 35 },
      medium: { price: 60, calories: 45 },
      large: { price: 70, calories: 60 },
    },
    iceLevels: ['less-ice', 'regular-ice', 'extra-ice'],
    sugarLevels: ['no-sugar', 'less-sugar', 'regular-sugar', 'extra-sugar'],
    addOns: [
      { id: 'lemon', name: 'Extra Lemon', price: 5, calories: 2 },
      { id: 'mint', name: 'Mint', price: 8, calories: 1 },
      { id: 'peach', name: 'Peach Flavor', price: 15, calories: 30 },
    ],
  },
  
  // Alcoholic
  {
    id: 'beer-local',
    name: 'Local Beer',
    nameAm: 'የአካባቢ ቢራ',
    description: 'Ethiopian draft beer, cold and refreshing',
    descriptionAm: 'የኢትዮጵያ ቀዝቃዛ ቢራ',
    price: 85,
    image: '/images/drinks-5.jpg',
    category: 'alcoholic',
    calories: 150,
    sizes: {
      small: { price: 70, calories: 110 },
      medium: { price: 85, calories: 150 },
      large: { price: 100, calories: 200 },
    },
    iceLevels: ['no-ice'],
    sugarLevels: ['no-sugar'],
    addOns: [
      { id: 'lemon', name: 'Lemon Slice', price: 5, calories: 2 },
    ],
    isPopular: true,
  },
  {
    id: 'wine-red',
    name: 'Red Wine (Glass)',
    nameAm: 'ቀይ ወይን (ብርጭቆ)',
    description: 'Premium Ethiopian red wine',
    descriptionAm: 'የኢትዮጵያ ፕሪሚየም ቀይ ወይን',
    price: 180,
    image: '/images/drinks-6.jpg',
    category: 'alcoholic',
    calories: 125,
    sizes: {
      small: { price: 150, calories: 100 },
      medium: { price: 180, calories: 125 },
      large: { price: 220, calories: 160 },
    },
    iceLevels: ['no-ice'],
    sugarLevels: ['no-sugar'],
    addOns: [],
  },
  {
    id: 'wine-white',
    name: 'White Wine (Glass)',
    nameAm: 'ነጭ ወይን (ብርጭቆ)',
    description: 'Crisp and refreshing white wine',
    descriptionAm: 'ንቁሃኛ እና ጣፋጭ ነጭ ወይን',
    price: 170,
    image: '/images/drinks-7.jpg',
    category: 'alcoholic',
    calories: 120,
    sizes: {
      small: { price: 140, calories: 95 },
      medium: { price: 170, calories: 120 },
      large: { price: 210, calories: 155 },
    },
    iceLevels: ['no-ice'],
    sugarLevels: ['no-sugar'],
    addOns: [],
  },
  {
    id: 'whiskey',
    name: 'Whiskey (Shot)',
    nameAm: 'ዊስኪ (ሼት)',
    description: 'Premium aged whiskey',
    descriptionAm: 'የዕድሜ ልክ ዊስኪ',
    price: 150,
    image: '/images/drinks-8.jpg',
    category: 'alcoholic',
    calories: 70,
    sizes: {
      small: { price: 120, calories: 50 },
      medium: { price: 150, calories: 70 },
      large: { price: 180, calories: 95 },
    },
    iceLevels: ['no-ice', 'regular-ice'],
    sugarLevels: ['no-sugar'],
    addOns: [
      { id: 'soda', name: 'Soda Water', price: 25, calories: 0 },
      { id: 'cola', name: 'Cola Mix', price: 35, calories: 45 },
    ],
  },
];

export const getDrinkById = (id: string): DrinkOption | undefined => {
  return drinks.find(drink => drink.id === id);
};

export const getDrinksByCategory = (category: string): DrinkOption[] => {
  if (category === 'all') return drinks;
  return drinks.filter(drink => drink.category === category);
};
