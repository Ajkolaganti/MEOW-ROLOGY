import { WeatherCondition, WeatherData, Meteorologist, DayForecast, PaywallPlan } from './types';
const barnabyImg = '/src/assets/images/barnaby_portrait_1781059185722.png';
const lunaImg = '/src/assets/images/luna_portrait_1781059200921.png';
const grumpyImg = '/src/assets/images/grumpy_portrait_1781059212701.png';


// Humorous Cat Facts list to inject into weather data
const HILARIOUS_CAT_FACTS = [
  "Cats can sense a atmospheric pressure drop using their whiskers. When they sense low pressure, they seek high cozy spaces (like your head at 3 AM).",
  "Raining cats and dogs dates back to old roofs where cats slept in the straw. When it rained heavily, they got washed out. Modern cats just complain to the CEO of Weather.",
  "Under direct sunlight, a cat can adjust their fur to form solar-absorption panels, maximizing fluff expansion by up to 45%.",
  "Wind is a known trigger for cat zoomies. When whiskers bend past 12 degrees of deflection, 'airplane ears' lock in, prompting high-speed drift maneuvers.",
  "During snowy weather, cats accelerate biscuit-making production by 300% to maximize thermal heat generation in their paw regions.",
  "Fog is just nature's giant hairball cloud lowering to the ground. A cat's vision is optimized to find laser signals even through the fluff.",
  "Humidity causes frizz in cat fur. Extreme wetness index has been linked to double-whammy self-licking schedules.",
  "A heavy thunderstorm triggers the 'Under-the-Blanket Protocol' in 89% of household felines. The other 11% fight the vacuum cleaner in solidarity.",
  "When the temperature dips below 62°F, cat-to-radiator magnetic attraction increases exponentially.",
  "A high Catnap Index of 9+ usually indicates perfect room temperature and a warm human laptop that has been left unattended."
];

// Helper to reliably hash string for consistent results
export function hashString(str: string): number {
  let hash = 0;
  const normalized = str.trim().toLowerCase();
  for (let i = 0; i < normalized.length; i++) {
    hash = normalized.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

// Convert city name to hilarious cat pun
export function getCityPun(city: string): string {
  const c = city.trim();
  if (!c) return "Paw-land";
  
  const presets: Record<string, string> = {
    "new york": "Mew York",
    "paris": "Purr-is",
    "london": "Meow-ndon",
    "tokyo": "Toe-kyo",
    "chicago": "Chi-claw-go",
    "san francisco": "San Fran-cat-co",
    "seattle": "Scratch-tle",
    "boston": "Biscuit-ton",
    "austin": "Claw-stin",
    "miami": "Meow-mi",
    "houston": "Hiss-ton",
    "dallas": "Claw-las",
    "denver": "Fur-ver",
    "sydney": "Shed-ney",
    "toronto": "Purr-onto",
    "berlin": "Fur-lin",
    "rome": "Roam-cat",
    "los angeles": "Claw-s Angeles",
    "las vegas": "Litter Vegas",
    "vancouver": "Van-claw-ver",
    "charlotte": "Cat-lotte",
    "singapore": "Shed-gapore",
    "amsterdam": "Cat-sterdam",
    "dublin": "Double-paw",
  };

  const lower = c.toLowerCase();
  if (presets[lower]) return presets[lower];

  // Dynamic pun rules based on starting letters
  if (lower.startsWith('l')) return 'Litter-' + c.slice(1);
  if (lower.startsWith('s')) return 'Scratch-' + c.slice(1);
  if (lower.startsWith('p')) return 'Purr' + (lower[1] === 'a' || lower[1] === 'u' ? '' : 'r') + '-' + c.slice(1);
  if (lower.startsWith('m')) return 'Meow-' + c.slice(1);
  if (lower.startsWith('h')) return 'Hiss-' + c.slice(1);
  if (lower.startsWith('c')) return 'Claw-' + c.slice(1);
  if (lower.startsWith('b')) return 'Biscuit-' + c.slice(1);
  if (lower.startsWith('n')) return 'Nip-' + c.slice(1);
  if (lower.startsWith('f')) return 'Purr-fect-' + c.slice(1);

  // Middle-of-word replacements
  if (lower.includes('par')) return c.replace(/par/i, 'Purr');
  if (lower.includes('per')) return c.replace(/per/i, 'Purr');
  if (lower.includes('mar')) return c.replace(/mar/i, 'Meow');
  if (lower.includes('cat')) return c;

  // Suffix fallback
  return c + '-claw';
}

// Generate consistent weather data based on city name
export function generateWeather(city: string): { data: WeatherData; forecast: DayForecast[] } {
  const hash = hashString(city);
  const conditionsList: WeatherCondition[] = ['sunny', 'rainy', 'snowy', 'cloudy', 'windy', 'foggy'];
  const condition = conditionsList[hash % conditionsList.length];

  // Temperature (Fahrenheit) based on weather condition
  let baseTemp = 72;
  if (condition === 'sunny') baseTemp = 82 + (hash % 15); // 82 to 97
  else if (condition === 'rainy') baseTemp = 58 + (hash % 12); // 58 to 70
  else if (condition === 'snowy') baseTemp = 18 + (hash % 15); // 18 to 33
  else if (condition === 'cloudy') baseTemp = 64 + (hash % 10); // 64 to 74
  else if (condition === 'windy') baseTemp = 52 + (hash % 15); // 52 to 67
  else if (condition === 'foggy') baseTemp = 48 + (hash % 12); // 48 to 60

  const temperature = baseTemp;
  const humidity = 15 + (hash % 80); // 15% to 95%
  const windSpeed = 2 + (hash % 38); // 2 to 40 mph
  
  // Calculate Nap indices
  let catnapRating = 5;
  if (condition === 'sunny') catnapRating = 9 + (hash % 2); // 9 or 10 (perfect sunbeams!)
  else if (condition === 'cloudy') catnapRating = 8; // Good diffuse light
  else if (condition === 'rainy') catnapRating = 7; // Comfy indoors but scary thunder risk
  else if (condition === 'snowy') catnapRating = 6; // Requires high heating setting
  else if (condition === 'windy') catnapRating = 4; // Whiskers twitching too fast
  else if (condition === 'foggy') catnapRating = 5; // Ambient but a bit damp

  const catometerScore = Math.min(100, Math.max(10, 20 + (hash % 81)));
  const funFact = HILARIOUS_CAT_FACTS[hash % HILARIOUS_CAT_FACTS.length];
  const punCity = getCityPun(city);

  const data: WeatherData = {
    city,
    punCity,
    temperature,
    condition,
    humidity,
    windSpeed,
    catnapRating,
    catometerScore,
    funFact,
  };

  // Generate 5-day forecast
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const currentDayIndex = new Date().getDay(); // 0 is Sunday
  
  const forecast: DayForecast[] = Array.from({ length: 5 }).map((_, index) => {
    const dayName = daysOfWeek[(currentDayIndex + index + 1) % 7];
    const dayHash = hash + index + 42;
    const dayCondition = conditionsList[dayHash % conditionsList.length];
    
    let high = temperature + (dayHash % 7) - 3;
    let low = high - 8 - (dayHash % 10);

    return {
      dayName,
      condition: dayCondition,
      tempHigh: Math.round(high),
      tempLow: Math.round(low),
    };
  });

  return { data, forecast };
}

// 3 Meteorologist Profiles with fully developed, hilarious personalities and custom weather commentary
export const METEOROLOGISTS: Meteorologist[] = [
  {
    id: 'barnaby',
    name: 'Dr. Barnaby Sutsworth',
    title: 'Chief Paw-cast Director',
    avatar: barnabyImg,
    bio: 'Wears a miniature tweed bow tie. Holds a Ph.D. in cardboard volume physics from MIT (Meow-chusetts Institute of Toy-mice).',
    temperament: 'analytical',
    advice: {
      sunny: "A magnificent day for carpet-based solar synthesis. Micro-particle pollen is low; direct vertical belly-rub parameters are nominal.",
      rainy: "Sky leaking has triggered standard moisture protocols. Outdoor ventures are statistically guaranteed to make you look like a sewer rat. Stay in and knock keys off the desk.",
      snowy: "Critical cold toe-bean alert! Extreme biscuit manufactory is ordered. If walking on frost, high-stepping is mandatory.",
      cloudy: "Diffuse luminance index is optimal. No harsh screen glares on human laptops, which makes lying on active keyboards extremely pleasant.",
      windy: "Whisker deflection angle is exceeding 15 degrees. Aerodynamic ear adjustment (airplane mode) is engaged. Relocate to the absolute center of a mattress.",
      foggy: "Severe hairball haze in effect. Shadows have a 92% likeness to imaginary laser pointers. Exercise caution while navigating hallways at high speed."
    }
  },
  {
    id: 'luna',
    name: 'Luna Sunshine',
    title: 'Executive Nap Consultant',
    avatar: lunaImg,
    bio: 'Professional sunbeam tracker. Can detect a warm radiator from three rooms away. Extremely enthusiastic about fluffiness.',
    temperament: 'hyper-energetic',
    advice: {
      sunny: "OH MY GOSH! Perfect yellow sunbeams EVERYWHERE! Run around at 3:00 AM! Show your belly to strangers! 15/10 nap rating!",
      rainy: "Nature is doing scary sky drips. Why did you allow this, human? I am screaming at the bathroom ceiling until it stops! We must build a blanket fort immediately!",
      snowy: "Cold, crunchy star-dust! Chase the white sparkles through the window until you get dizzy! Then sleep inside a fresh warm dryer sheet drawer!",
      cloudy: "The big sky pillows are hiding the main sun lamp. Very unfair! Fortunately, the microwave is warm and we can steal socks to snuggle.",
      windy: "SO MANY LEAVES ARE SPINNING! Zoomies are mandatory! My ears are pinned back and I am traveling at Mach 5 through the kitchen!",
      foggy: "The whole world is wrapped in cat wool! It’s like a giant soft playground, but also spooky. Let's hide behind the curtains and jump out at ankles!"
    }
  },
  {
    id: 'grumpy',
    name: 'Sir Francis Grumpy-Claws',
    title: 'VP of General Dissatisfaction',
    avatar: grumpyImg,
    bio: 'Unimpressed by your carbon-based life, your thermostat budget, and the current wet food brand. Thinks weather was a mistake.',
    temperament: 'extremely-grumpy',
    advice: {
      sunny: "Too bright. The solar ball is staring directly at me like a giant glowing eyeball. I will spend the day in the dark bottom of the laundry basket. Leave me alone.",
      rainy: "It is wet. My paws are dry, but my soul is soaked in disgust. I plan to knock exactly three expensive vials of cologne off the counter in spite. Fix it.",
      snowy: "Toe beans are cold. Absolutely catastrophic. This dwelling is a frozen wasteland. I am staring at the pantry door with intense psychic rage until salmon appears.",
      cloudy: "Grey and dull, matching my opinion of your career choices. Highly recommend turning on the electric blanket, or I will sleep on your neck.",
      windy: "The atmosphere is misbehaving. The wind messed up my left fluff patch. Unforgivable. I am attacking the curtains until they learn their lesson.",
      foggy: "Disgusting damp hairball mist. Can't see the bird feeder. This is a deliberate conspiracy to starve me of standard entertainment. I am biting your toe."
    }
  }
];

// Funny dummy plans for the paywall
export const DUMMY_PAYWALL_PLANS: PaywallPlan[] = [
  {
    id: 'paw_cast',
    name: 'Single Paw-cast',
    price: '$0.99',
    description: 'Instant access to this city\'s feline forecast. Valid for exactly 5 meows or until the sun goes down.',
    badge: 'Popular'
  },
  {
    id: 'unlimited_catnip',
    name: 'Golden Catnip Plan',
    price: '$9.99/mo',
    description: 'Unlock infinite forecasts, custom chin scratches, and the secret key to where the red laser pointer comes from.',
    badge: 'Best Value',
    savings: 'Save 80% Fluff'
  },
  {
    id: 'litter_vip',
    name: 'Claw-ed VIP Access',
    price: '$199.99/yr',
    description: 'Ultra Premium. Includes personal video advice from Barnaby, draft exclusion door stoppers, and priority box-sitting reservations.',
    badge: 'Rich Kitten Only'
  }
];

export const MOCK_PAYMENT_STEPS = [
  "Connecting to Cat-Central Security Node...",
  "Sniffing transaction credibility (sniff, sniff)...",
  "Checking for hidden loose coins under sofa cushions...",
  "Trading catnip shares on the feline NYSE...",
  "Verif-eyeing claw-dentials...",
  "Purr-chase Approved! Launching high-resolution paw-cast..."
];
