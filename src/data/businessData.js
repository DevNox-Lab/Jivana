// Centralized business data for Restaurant Jivana
// All copy, contact info, hours, menu items, and demo metrics live here.

export const businessData = {
  name: 'Restaurant Jivana',
  tagline: 'Sea-facing dining, live music, and rooftop evenings in El Jadida.',
  type: 'Restaurant',
  city: 'El Jadida',
  country: 'Morocco',
  address: 'Avenue Ennasser, BD Mohammed Arsalane, El Jadida 24000, Morocco',
  shortAddress: 'Avenue Ennasser · El Jadida 24000',
  phone: '+212 8 08 66 03 45',
  phoneHref: 'tel:+212808660345',
  email: 'restaurantjivana@gmail.com',
  emailHref: 'mailto:restaurantjivana@gmail.com',
  hours: {
    label: 'Open daily · 7 AM – 12 AM',
    daily: '7:00 AM — 12:00 AM',
    peak: '6 PM — 11 PM (dinner)',
    weekend: '12 PM — 11 PM (weekend demand)',
    days: [
      { day: 'Monday', hours: '7:00 AM – 12:00 AM' },
      { day: 'Tuesday', hours: '7:00 AM – 12:00 AM' },
      { day: 'Wednesday', hours: '7:00 AM – 12:00 AM' },
      { day: 'Thursday', hours: '7:00 AM – 12:00 AM' },
      { day: 'Friday', hours: '7:00 AM – 12:00 AM' },
      { day: 'Saturday', hours: '7:00 AM – 12:00 AM' },
      { day: 'Sunday', hours: '7:00 AM – 12:00 AM' },
    ],
  },
  priceRange: '25 – 160 MAD',
  social: {
    instagram: {
      handle: '@restaurant_jivana',
      url: 'https://www.instagram.com/restaurant_jivana',
      followers: '9.6k',
    },
    facebook: {
      handle: 'Restaurant Jivana',
      url: 'https://www.facebook.com/',
      followers: '854',
    },
  },
  maps: {
    url: 'https://www.google.com/maps/place/Restaurant+Jivana/data=!4m7!3m6!1s0xda91dad26d77be1:0x6750e30a2b8f135!8m2!3d33.2533258!4d-8.526833!16s%2Fg%2F11tf5763cp',
    embed:
      'https://www.google.com/maps?q=33.2533258,-8.526833&z=16&hl=en&output=embed',
    lat: 33.2533258,
    lng: -8.526833,
  },
  rating: {
    average: 3.9,
    total: 411,
    distribution: { 5: 218, 4: 76, 3: 31, 2: 14, 1: 72 },
  },
  recognitions: [
    'Recommended on Restaurant Guru · 2024',
    'Sea-facing location in El Jadida',
    'Trusted by tourists and locals',
  ],
};

// Heroes / badges used in the hero band
export const heroBadges = [
  { label: 'Sea-facing location', icon: 'Waves' },
  { label: '9.6k Instagram followers', icon: 'Instagram' },
  { label: 'Restaurant Guru · 2024', icon: 'Award' },
  { label: 'Rooftop seating', icon: 'Building2' },
  { label: 'Live music', icon: 'Music2' },
  { label: 'Open daily 7 AM – 12 AM', icon: 'Clock' },
];

// Social / Ads conversion funnel cards
export const conversionCards = [
  {
    title: 'Instagram audience',
    value: '9.6k followers',
    description:
      'Funnel Reels, story taps, and bio link clicks into actual reservations and dinner bookings.',
    accent: 'from-rose-400/30 to-fuchsia-400/30',
    icon: 'Instagram',
  },
  {
    title: 'Facebook audience',
    value: '854 followers',
    description:
      'Capture local Facebook discovery into menu views, calls, and directions in one tap.',
    accent: 'from-blue-400/30 to-sky-400/30',
    icon: 'Facebook',
  },
  {
    title: 'Paid ad traffic',
    value: 'Active ad spend',
    description:
      'Send paid traffic to a branded experience instead of a scrollable social feed.',
    accent: 'from-orange-400/30 to-rose-400/30',
    icon: 'Megaphone',
  },
  {
    title: 'Sea-view reservation funnel',
    value: '1-tap booking',
    description:
      'Visitors land on a dedicated reservation flow built around your sea-view tables.',
    accent: 'from-cyan-400/30 to-teal-400/30',
    icon: 'CalendarHeart',
  },
  {
    title: 'Google Maps & directions',
    value: 'Tourist friendly',
    description:
      'A polished site reinforces your Maps listing and earns the “directions” tap from tourists.',
    accent: 'from-emerald-400/30 to-lime-400/30',
    icon: 'MapPinned',
  },
  {
    title: 'Menu discovery',
    value: '25 – 160 MAD',
    description:
      'A digital menu shapes expectations before guests arrive — fewer surprises, more confidence.',
    accent: 'from-amber-400/30 to-yellow-400/30',
    icon: 'UtensilsCrossed',
  },
  {
    title: 'Reputation-building experience page',
    value: 'Owned narrative',
    description:
      'Tell the Jivana story on your terms — sea view, rooftop, live music, ambiance.',
    accent: 'from-violet-400/30 to-indigo-400/30',
    icon: 'Sparkles',
  },
];

export const trustHighlights = [
  { label: 'Google rating', value: '3.9 / 5', icon: 'Star' },
  { label: 'Total reviews', value: '411', icon: 'MessagesSquare' },
  { label: 'Five-star reviews', value: '218', icon: 'BadgeCheck' },
  { label: 'Restaurant Guru', value: '2024', icon: 'Award' },
  { label: 'Sea-facing setting', value: 'Ocean view', icon: 'Waves' },
  { label: 'Rooftop seating', value: 'Open air', icon: 'Building2' },
  { label: 'Live music', value: 'Weekend energy', icon: 'Music2' },
  { label: 'Reservations', value: 'Recommended', icon: 'CalendarCheck' },
];

export const seaViewHighlights = [
  {
    title: 'Sea-facing dining',
    body: 'Tables with direct ocean-side views — a moment guests want to post and remember.',
    icon: 'Waves',
    scene: 'scene-sea',
    image: 'seaView',
  },
  {
    title: 'Rooftop seating',
    body: 'Open-air rooftop tables for sunset dinners, dates, and long evenings.',
    icon: 'Building2',
    scene: 'scene-rooftop',
    image: 'rooftop',
  },
  {
    title: 'Outdoor seating',
    body: 'Relaxed outdoor tables for breakfast, brunch, and casual late afternoons.',
    icon: 'TreePalm',
    scene: 'scene-sand',
    image: 'outdoor',
  },
  {
    title: 'Romantic & upmarket',
    body: 'A trendy, cozy, quiet atmosphere — built for date nights and special occasions.',
    icon: 'Heart',
    scene: 'scene-sunset',
    image: 'romantic',
  },
  {
    title: 'Sunset dinners',
    body: 'Peak energy from 6 PM as the sun drops over the Atlantic — book early.',
    icon: 'Sunset',
    scene: 'scene-sunset',
    image: 'sunsetDinner',
  },
  {
    title: 'Tourist friendly',
    body: 'A go-to El Jadida experience for visitors, families, and weekend groups.',
    icon: 'Compass',
    scene: 'scene-sea',
    image: 'tourist',
  },
];

export const seatingPreferences = [
  'Sea-view table',
  'Rooftop seating',
  'Outdoor seating',
  'Romantic table',
  'Family table',
  'Group table',
];

export const occasions = [
  'Breakfast',
  'Brunch',
  'Lunch',
  'Dinner',
  'Birthday',
  'Tourist visit',
  'Live music night',
];

// Menu categories and items
export const menuCategories = [
  'All',
  'Breakfast',
  'Brunch',
  'Seafood',
  'Grill',
  'Moroccan Plates',
  'Small Plates',
  'Vegan',
  'Vegetarian',
  'Cocktails',
  'Coffee',
  'Desserts',
  'Kids Menu',
  'Late Night',
];

export const menuItems = [
  {
    id: 'jivana-sea-plate',
    name: 'Jivana Sea Plate',
    category: 'Seafood',
    description: 'Chef’s sea-view tasting plate — grilled prawns, calamari, sea bass, lemon, herbs.',
    price: 160,
    labels: ['Sea View', 'Signature', 'Popular'],
    scene: 'scene-sea',
    image: 'jivanaSeaPlate',
  },
  {
    id: 'grilled-fish',
    name: 'Grilled Fish Selection',
    category: 'Grill',
    description: 'Daily catch from the Atlantic, charcoal-grilled with Moroccan spice and citrus.',
    price: 140,
    labels: ['Sea View', 'Popular'],
    scene: 'scene-sunset',
    image: 'grilledFish',
  },
  {
    id: 'moroccan-small-plates',
    name: 'Moroccan Small Plates',
    category: 'Small Plates',
    description: 'Zaalouk, taktouka, marinated olives, fresh khobz — a relaxed local opener.',
    price: 65,
    labels: ['Signature', 'Vegetarian'],
    scene: 'scene-sand',
    image: 'moroccanSmallPlates',
  },
  {
    id: 'chicken-tagine',
    name: 'Chicken Tagine',
    category: 'Moroccan Plates',
    description: 'Slow-cooked chicken, preserved lemon, green olives, saffron — served in clay.',
    price: 95,
    labels: ['Popular'],
    scene: 'scene-sunset',
    image: 'chickenTagine',
  },
  {
    id: 'rooftop-brunch',
    name: 'Rooftop Brunch Plate',
    category: 'Brunch',
    description: 'Eggs, smoked salmon, avocado, msemen, fresh juice — perfect for weekends.',
    price: 110,
    labels: ['Sea View', 'Popular'],
    scene: 'scene-sand',
    image: 'rooftopBrunch',
  },
  {
    id: 'vegan-bowl',
    name: 'Vegan Fresh Bowl',
    category: 'Vegan',
    description: 'Quinoa, roasted veg, chickpeas, tahini-lemon dressing, seasonal greens.',
    price: 85,
    labels: ['Vegan'],
    scene: 'scene-sand',
    image: 'veganBowl',
  },
  {
    id: 'vegetarian-couscous',
    name: 'Vegetarian Couscous',
    category: 'Vegetarian',
    description: 'Seven-vegetable couscous, smen-free, slow simmered in herbed broth.',
    price: 90,
    labels: ['Vegetarian'],
    scene: 'scene-sand',
    image: 'vegetarianCouscous',
  },
  {
    id: 'signature-cocktail',
    name: 'Signature Jivana Cocktail',
    category: 'Cocktails',
    description: 'Citrus, mint, gold rim — designed for sunset and rooftop nights.',
    price: 95,
    labels: ['Cocktail', 'Signature'],
    scene: 'scene-sunset',
    image: 'signatureCocktail',
  },
  {
    id: 'sunset-mocktail',
    name: 'Sunset Mocktail',
    category: 'Cocktails',
    description: 'Pomegranate, orange blossom, lime, sparkling — alcohol-free.',
    price: 55,
    labels: ['Cocktail', 'Popular'],
    scene: 'scene-sunset',
    image: 'sunsetMocktail',
  },
  {
    id: 'fresh-coffee',
    name: 'Fresh Coffee Selection',
    category: 'Coffee',
    description: 'Espresso, café noir, café au lait, cappuccino — fresh roast, slow morning.',
    price: 25,
    labels: ['Popular'],
    scene: 'scene-sand',
    image: 'freshCoffee',
  },
  {
    id: 'breakfast-plate',
    name: 'Jivana Breakfast Plate',
    category: 'Breakfast',
    description: 'Msemen, baghrir, olive oil, amlou, honey, eggs, fresh-squeezed orange.',
    price: 70,
    labels: ['Sea View', 'Popular'],
    scene: 'scene-sand',
    image: 'breakfastPlate',
  },
  {
    id: 'dessert-trio',
    name: 'Dessert Trio',
    category: 'Desserts',
    description: 'Three seasonal Jivana desserts — chocolate, citrus, and a Moroccan classic.',
    price: 75,
    labels: ['Signature'],
    scene: 'scene-sunset',
    image: 'dessertTrio',
  },
  {
    id: 'kids-meal',
    name: 'Kids Mini Meal',
    category: 'Kids Menu',
    description: 'Grilled chicken strips, fries, fresh juice, mini dessert. High chairs available.',
    price: 60,
    labels: ['Kids'],
    scene: 'scene-sand',
    image: 'kidsMeal',
  },
  {
    id: 'late-night-grill',
    name: 'Late Night Grill Plate',
    category: 'Late Night',
    description: 'Mixed grill, harissa, charred lemon — served until close.',
    price: 120,
    labels: ['Late Night', 'Popular'],
    scene: 'scene-night',
    image: 'lateNightGrill',
  },
  {
    id: 'salad-bar',
    name: 'Atlantic Salad Bar',
    category: 'Small Plates',
    description: 'Build your own from market greens, grains, seafood, and Moroccan condiments.',
    price: 80,
    labels: ['Vegetarian', 'Popular'],
    scene: 'scene-sand',
    image: 'saladBar',
  },
  {
    id: 'tea-selection',
    name: 'Moroccan Tea Selection',
    category: 'Coffee',
    description: 'Atay bil naânaâ, verbena, absinthe leaf — poured the traditional way.',
    price: 30,
    labels: ['Signature'],
    scene: 'scene-sunset',
    image: 'teaSelection',
  },
];

// Evening / live music highlights
export const eveningHighlights = [
  { label: 'Live music', icon: 'Music2' },
  { label: 'Cocktails', icon: 'Wine' },
  { label: 'Happy-hour drinks', icon: 'GlassWater' },
  { label: 'Happy-hour food', icon: 'UtensilsCrossed' },
  { label: 'Late-night dining', icon: 'Moon' },
  { label: 'Romantic dinners', icon: 'Heart' },
  { label: 'Group nights', icon: 'Users' },
  { label: 'Weekend energy', icon: 'Sparkles' },
];

// Ad-campaign style offers
export const offers = [
  {
    title: 'Sea-View Dinner',
    tag: 'Signature',
    body: 'Reserve a sea-facing table for two with curated chef plates and sunset timing.',
    cta: 'Reserve',
    accent: 'scene-sunset',
    icon: 'Waves',
    image: 'offerSeaDinner',
  },
  {
    title: 'Weekend Brunch',
    tag: 'Saturday & Sunday',
    body: 'Slow weekend brunch on the rooftop — eggs, msemen, fresh juice, ocean breeze.',
    cta: 'Book Brunch',
    accent: 'scene-sand',
    icon: 'Coffee',
    image: 'offerBrunch',
  },
  {
    title: 'Happy-Hour Drinks',
    tag: 'Daily Window',
    body: 'Signature cocktails, mocktails, and small plates during the golden hour.',
    cta: 'Plan a Visit',
    accent: 'scene-sunset',
    icon: 'GlassWater',
    image: 'offerHappyHour',
  },
  {
    title: 'Family Meal Offer',
    tag: 'Family Friendly',
    body: 'Family table, kids’ menu, high chairs, and a relaxed sea-facing setting.',
    cta: 'Reserve',
    accent: 'scene-sand',
    icon: 'Users',
    image: 'offerFamily',
  },
  {
    title: 'Birthday Dinner Package',
    tag: 'Special Occasions',
    body: 'Reserved table, dessert trio, and a setup tailored to your celebration.',
    cta: 'Plan Birthday',
    accent: 'scene-sunset',
    icon: 'Cake',
    image: 'offerBirthday',
  },
  {
    title: 'Live Music Night',
    tag: 'Evening Vibes',
    body: 'Cocktails, late-night food, and live music on selected evenings.',
    cta: 'See Schedule',
    accent: 'scene-night',
    icon: 'Music2',
    image: 'offerLiveMusic',
  },
];

// Family / tourist / group section
export const familyHighlights = [
  { label: 'Family friendly', icon: 'Users' },
  { label: 'Groups welcome', icon: 'Users2' },
  { label: 'Tourists welcome', icon: 'Compass' },
  { label: 'Good for kids birthdays', icon: 'Cake' },
  { label: 'Kids menu', icon: 'CookingPot' },
  { label: 'High chairs', icon: 'Baby' },
  { label: 'Breakfast & brunch', icon: 'Coffee' },
  { label: 'Lunch & dinner', icon: 'UtensilsCrossed' },
  { label: 'Free parking', icon: 'ParkingCircle' },
];

// Curated review-style messaging
export const reviews = [
  {
    name: 'Yasmine R.',
    role: 'Tourist · Casablanca',
    body: 'A beautiful sea-facing place for dinner, live music, and cocktails. The rooftop sunset was unforgettable.',
    stars: 5,
  },
  {
    name: 'Mehdi A.',
    role: 'Local · El Jadida',
    body: 'Great location for brunch, family visits, and evening meals. Service felt warm and the view did the rest.',
    stars: 5,
  },
  {
    name: 'Sofia L.',
    role: 'Visitor · France',
    body: 'A memorable El Jadida restaurant with rooftop atmosphere and ocean-side energy. We came back twice.',
    stars: 5,
  },
];

// Accessibility & convenience
export const accessibilityItems = [
  { label: 'Wheelchair-accessible entrance', icon: 'Accessibility' },
  { label: 'Wheelchair-accessible seating', icon: 'Armchair' },
  { label: 'Wheelchair-accessible toilet', icon: 'Accessibility' },
  { label: 'Gender-neutral toilets', icon: 'BadgeCheck' },
  { label: 'Free Wi-Fi', icon: 'Wifi' },
  { label: 'Free street parking', icon: 'ParkingCircle' },
  { label: 'Free parking lot', icon: 'ParkingCircle' },
  { label: 'Credit cards', icon: 'CreditCard' },
  { label: 'Debit cards', icon: 'CreditCard' },
  { label: 'NFC mobile payments', icon: 'Smartphone' },
  { label: 'Cheques accepted', icon: 'Receipt' },
];

// Nav
export const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Sea View', href: '#sea-view' },
  { label: 'Reservations', href: '#reserve' },
  { label: 'Live Music', href: '#live-music' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];
