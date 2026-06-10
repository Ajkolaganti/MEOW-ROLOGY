export type WeatherCondition =
  | 'sunny'
  | 'rainy'
  | 'snowy'
  | 'cloudy'
  | 'windy'
  | 'foggy';

export interface Meteorologist {
  id: string;
  name: string;
  title: string;
  avatar: string; // Funny cat facial graphic/emoji or styling
  bio: string;
  temperament: 'analytical' | 'hyper-energetic' | 'extremely-grumpy';
  advice: Record<WeatherCondition, string>;
}

export interface WeatherData {
  city: string;
  punCity: string;
  temperature: number; // in Fahrenheit
  condition: WeatherCondition;
  humidity: number; // as "Relative Wet Fur Index"
  windSpeed: number; // as "Whisker Blow-back Velocity"
  catnapRating: number; // 0 to 10 scale of suitability for nap
  catometerScore: number; // 0 to 100 on overall feline compliance
  funFact: string;
}

export interface DayForecast {
  dayName: string;
  condition: WeatherCondition;
  tempHigh: number;
  tempLow: number;
}

export interface PaywallPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  badge?: string;
  savings?: string;
}
