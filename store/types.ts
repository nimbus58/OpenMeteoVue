import type {
  CurrentWeather,
  HourlyForecastItem,
  DailyForecastItem,
} from '@/services/weather-api';
import type { LocationData } from '@/services/location';

export type Language = 'en' | 'fr';

export interface WeatherState {
  currentWeather: CurrentWeather | null;
  hourlyForecast: HourlyForecastItem[];
  dailyForecast: DailyForecastItem[];
  location: LocationData | null;
  language: Language;
  lastUpdated: number | null;
  isLoading: boolean;
  error: string | null;
}

export interface WeatherActions {
  fetchWeatherData: () => Promise<void>;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export type WeatherStore = WeatherState & WeatherActions;

export interface Preferences {
  language: Language;
}
