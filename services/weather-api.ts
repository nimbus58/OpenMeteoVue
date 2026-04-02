const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

const CURRENT_VARS = [
  'temperature_2m',
  'relative_humidity_2m',
  'precipitation',
  'weather_code',
  'cloud_cover',
  'pressure_msl',
  'wind_speed_10m',
  'wind_direction_10m',
].join(',');

const HOURLY_VARS = [
  'temperature_2m',
  'precipitation_probability',
  'weather_code',
  'wind_speed_10m',
  'visibility',
].join(',');

const DAILY_VARS = [
  'temperature_2m_max',
  'temperature_2m_min',
  'precipitation_sum',
  'weather_code',
  'sunrise',
  'sunset',
].join(',');

export interface CurrentWeather {
  temperature: number;
  pressure: number;
  cloudCover: number;
  windDirection: number;
  windSpeed: number;
  humidity: number;
  precipitation: number;
  visibility: number;
  weatherCode: number;
  time: string;
}

export interface HourlyForecastItem {
  time: string;
  temperature: number;
  precipitationProbability: number;
  weatherCode: number;
  windSpeed: number;
  isNight: boolean;
}

export interface DailyForecastItem {
  date: string;
  maxTemp: number;
  minTemp: number;
  precipitationSum: number;
  weatherCode: number;
  sunrise: string;
  sunset: string;
}

export interface WeatherData {
  currentWeather: CurrentWeather;
  hourlyForecast: HourlyForecastItem[];
  dailyForecast: DailyForecastItem[];
}

interface FetchWeatherParams {
  latitude: number;
  longitude: number;
}

export async function fetchWeather({
  latitude,
  longitude,
}: FetchWeatherParams): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),
    current: CURRENT_VARS,
    hourly: HOURLY_VARS,
    daily: DAILY_VARS,
    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`${BASE_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const data = await response.json();
  return transformWeatherData(data);
}

function transformWeatherData(data: Record<string, any>): WeatherData {
  const now = new Date();

  // Find the hourly index closest to the current time for visibility
  let currentHourIndex = 0;
  if (data.hourly?.time) {
    for (let i = 0; i < data.hourly.time.length; i++) {
      if (new Date(data.hourly.time[i]) >= now) {
        currentHourIndex = Math.max(0, i > 0 ? i - 1 : 0);
        break;
      }
    }
  }

  const currentWeather: CurrentWeather = {
    temperature: data.current?.temperature_2m ?? 0,
    pressure: data.current?.pressure_msl ?? 1013,
    cloudCover: data.current?.cloud_cover ?? 0,
    windDirection: data.current?.wind_direction_10m ?? 0,
    windSpeed: data.current?.wind_speed_10m ?? 0,
    humidity: data.current?.relative_humidity_2m ?? 0,
    precipitation: data.current?.precipitation ?? 0,
    visibility: (data.hourly?.visibility?.[currentHourIndex] ?? 10000) / 1000,
    weatherCode: data.current?.weather_code ?? 0,
    time: data.current?.time ?? new Date().toISOString(),
  };

  // Build daily forecast first so we can reference sunrise/sunset for hourly
  const dailyForecast: DailyForecastItem[] = [];
  const sunriseTimes: Date[] = [];
  const sunsetTimes: Date[] = [];
  if (data.daily?.time) {
    for (let i = 0; i < data.daily.time.length; i++) {
      const sr = data.daily.sunrise?.[i] ?? '';
      const ss = data.daily.sunset?.[i] ?? '';
      dailyForecast.push({
        date: data.daily.time[i],
        maxTemp: data.daily.temperature_2m_max?.[i] ?? 0,
        minTemp: data.daily.temperature_2m_min?.[i] ?? 0,
        precipitationSum: data.daily.precipitation_sum?.[i] ?? 0,
        weatherCode: data.daily.weather_code?.[i] ?? 0,
        sunrise: sr,
        sunset: ss,
      });
      sunriseTimes.push(new Date(sr));
      sunsetTimes.push(new Date(ss));
    }
  }

  // Build hourly forecast starting from current hour, up to 48 entries
  const dailyDates: string[] = data.daily?.time ?? [];
  const hourlyForecast: HourlyForecastItem[] = [];
  if (data.hourly?.time) {
    const startIdx = currentHourIndex;
    const endIdx = Math.min(startIdx + 48, data.hourly.time.length);
    for (let i = startIdx; i < endIdx; i++) {
      const hTime = data.hourly.time[i] as string;
      const hDate = new Date(hTime);
      const hDateStr = hTime.substring(0, 10); // "YYYY-MM-DD"

      // Find the matching day for sunrise/sunset lookup
      let night = false;
      const dayIdx = dailyDates.indexOf(hDateStr);
      if (dayIdx !== -1) {
        night = hDate < sunriseTimes[dayIdx] || hDate >= sunsetTimes[dayIdx];
      }

      hourlyForecast.push({
        time: hTime,
        temperature: data.hourly.temperature_2m?.[i] ?? 0,
        precipitationProbability: data.hourly.precipitation_probability?.[i] ?? 0,
        weatherCode: data.hourly.weather_code?.[i] ?? 0,
        windSpeed: data.hourly.wind_speed_10m?.[i] ?? 0,
        isNight: night,
      });
    }
  }

  return { currentWeather, hourlyForecast, dailyForecast };
}
