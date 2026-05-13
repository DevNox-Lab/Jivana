// Themed photography for the Restaurant Jivana demo.
//
// Hero photos are served from local `public/photos/*` so they never depend on
// an external image service. Section photos fall back to LoremFlickr by keyword
// (real CC-licensed photos from Flickr) and, if any of those fail to load, the
// underlying CSS `scene-*` gradient (defined in src/index.css) shows through.

const lf = (width, height, keywords, lock) =>
  `https://loremflickr.com/${width}/${height}/${encodeURIComponent(keywords)}?lock=${lock}`;

export const images = {
  // Hero / atmosphere — local files (bulletproof)
  heroSea: '/photos/hero-sea-view.jpg',
  heroDining: '/photos/hero-sea-view.jpg',
  heroRooftop: lf(1400, 900, 'rooftop,terrace,city', 13),

  // Sea-view experience tiles
  seaView: lf(1200, 900, 'ocean,view,sea', 21),
  rooftop: lf(1200, 900, 'rooftop,bar,terrace', 22),
  outdoor: lf(1200, 900, 'restaurant,patio,outdoor', 23),
  romantic: lf(1200, 900, 'restaurant,candle,romantic', 24),
  sunsetDinner: lf(1200, 900, 'sunset,dinner,beach', 25),
  tourist: lf(1200, 900, 'morocco,coast,travel', 26),

  // Menu items
  jivanaSeaPlate: lf(800, 600, 'seafood,plate,prawn', 31),
  grilledFish: lf(800, 600, 'grilled,fish,plate', 32),
  moroccanSmallPlates: lf(800, 600, 'mezze,olives,bread', 33),
  chickenTagine: lf(800, 600, 'tagine,moroccan,chicken', 34),
  rooftopBrunch: lf(800, 600, 'brunch,eggs,avocado', 35),
  veganBowl: lf(800, 600, 'vegan,bowl,quinoa', 36),
  vegetarianCouscous: lf(800, 600, 'couscous,vegetables,moroccan', 37),
  signatureCocktail: lf(800, 600, 'cocktail,bar,glass', 38),
  sunsetMocktail: lf(800, 600, 'mocktail,citrus,drink', 39),
  freshCoffee: lf(800, 600, 'coffee,espresso,cup', 40),
  breakfastPlate: lf(800, 600, 'breakfast,morocco,bread', 41),
  dessertTrio: lf(800, 600, 'dessert,chocolate,plate', 42),
  kidsMeal: lf(800, 600, 'kids,meal,fries', 43),
  lateNightGrill: lf(800, 600, 'grill,meat,skewers', 44),
  saladBar: lf(800, 600, 'salad,greens,bowl', 45),
  teaSelection: lf(800, 600, 'moroccan,tea,mint', 46),

  // Offers
  offerSeaDinner: lf(1200, 800, 'sea,dinner,restaurant', 51),
  offerBrunch: lf(1200, 800, 'brunch,table,morning', 52),
  offerHappyHour: lf(1200, 800, 'cocktail,bar,sunset', 53),
  offerFamily: lf(1200, 800, 'family,dining,restaurant', 54),
  offerBirthday: lf(1200, 800, 'birthday,cake,celebration', 55),
  offerLiveMusic: lf(1200, 800, 'live,music,concert', 56),

  // Live music + evening
  liveMusic: lf(1400, 900, 'live,music,stage', 61),

  // Family / tourists / groups
  family: lf(1200, 900, 'family,restaurant,dinner', 71),

  // Final CTA backdrop
  cta: lf(1800, 1000, 'ocean,sunset,horizon', 81),
};

export default images;
