interface WeatherCodeInfo {
  en: string;
  fr: string;
  icon: string;
  /** Alternate icon shown during nighttime hours. Falls back to `icon` when unset. */
  nightIcon?: string;
}

export const weatherCodes: Record<number, WeatherCodeInfo> = {
  0:  { en: 'Clear Sky',              fr: 'Ciel d\u00e9gag\u00e9',              icon: '\u2600\uFE0F',       nightIcon: '\uD83C\uDF19' },
  1:  { en: 'Mainly Clear',           fr: 'Principalement d\u00e9gag\u00e9',    icon: '\uD83C\uDF24\uFE0F', nightIcon: '\uD83C\uDF19' },
  2:  { en: 'Partly Cloudy',          fr: 'Partiellement nuageux',              icon: '\u26C5',             nightIcon: '\uD83C\uDF19' },
  3:  { en: 'Overcast',               fr: 'Couvert',                            icon: '\u2601\uFE0F' },
  45: { en: 'Fog',                    fr: 'Brouillard',                         icon: '\uD83C\uDF2B\uFE0F' },
  48: { en: 'Rime Fog',               fr: 'Brouillard givrant',                 icon: '\uD83C\uDF2B\uFE0F' },
  51: { en: 'Light Drizzle',          fr: 'Bruine l\u00e9g\u00e8re',            icon: '\uD83C\uDF26\uFE0F', nightIcon: '\uD83C\uDF27\uFE0F' },
  53: { en: 'Moderate Drizzle',       fr: 'Bruine mod\u00e9r\u00e9e',           icon: '\uD83C\uDF26\uFE0F', nightIcon: '\uD83C\uDF27\uFE0F' },
  55: { en: 'Dense Drizzle',          fr: 'Bruine dense',                       icon: '\uD83C\uDF26\uFE0F', nightIcon: '\uD83C\uDF27\uFE0F' },
  56: { en: 'Freezing Drizzle',       fr: 'Bruine vergla\u00e7ante',            icon: '\uD83C\uDF27\uFE0F' },
  57: { en: 'Heavy Freezing Drizzle', fr: 'Bruine vergla\u00e7ante forte',      icon: '\uD83C\uDF27\uFE0F' },
  61: { en: 'Slight Rain',            fr: 'Pluie l\u00e9g\u00e8re',            icon: '\uD83C\uDF27\uFE0F' },
  63: { en: 'Moderate Rain',          fr: 'Pluie mod\u00e9r\u00e9e',           icon: '\uD83C\uDF27\uFE0F' },
  65: { en: 'Heavy Rain',             fr: 'Forte pluie',                        icon: '\uD83C\uDF27\uFE0F' },
  66: { en: 'Freezing Rain',          fr: 'Pluie vergla\u00e7ante',            icon: '\uD83C\uDF27\uFE0F' },
  67: { en: 'Heavy Freezing Rain',    fr: 'Forte pluie vergla\u00e7ante',      icon: '\uD83C\uDF27\uFE0F' },
  71: { en: 'Slight Snow',            fr: 'Neige l\u00e9g\u00e8re',            icon: '\uD83C\uDF28\uFE0F' },
  73: { en: 'Moderate Snow',          fr: 'Neige mod\u00e9r\u00e9e',           icon: '\uD83C\uDF28\uFE0F' },
  75: { en: 'Heavy Snow',             fr: 'Forte neige',                        icon: '\u2744\uFE0F' },
  77: { en: 'Snow Grains',            fr: 'Grains de neige',                    icon: '\uD83C\uDF28\uFE0F' },
  80: { en: 'Light Showers',          fr: 'Averses l\u00e9g\u00e8res',         icon: '\uD83C\uDF26\uFE0F', nightIcon: '\uD83C\uDF27\uFE0F' },
  81: { en: 'Moderate Showers',       fr: 'Averses mod\u00e9r\u00e9es',        icon: '\uD83C\uDF26\uFE0F', nightIcon: '\uD83C\uDF27\uFE0F' },
  82: { en: 'Heavy Showers',          fr: 'Averses violentes',                  icon: '\u26C8\uFE0F' },
  85: { en: 'Light Snow Showers',     fr: 'Averses de neige',                   icon: '\uD83C\uDF28\uFE0F' },
  86: { en: 'Heavy Snow Showers',     fr: 'Fortes averses de neige',           icon: '\uD83C\uDF28\uFE0F' },
  95: { en: 'Thunderstorm',           fr: 'Orage',                              icon: '\u26C8\uFE0F' },
  96: { en: 'Thunderstorm + Hail',    fr: 'Orage avec gr\u00eale',             icon: '\u26C8\uFE0F' },
  99: { en: 'Severe Thunderstorm',    fr: 'Orage violent',                      icon: '\u26C8\uFE0F' },
};

export function getWeatherIcon(code: number, isNight = false): string {
  const info = weatherCodes[code] ?? weatherCodes[0];
  return isNight && info.nightIcon ? info.nightIcon : info.icon;
}

export function getWeatherInfo(code: number, language: 'en' | 'fr') {
  const info = weatherCodes[code] ?? weatherCodes[0];
  return {
    description: info[language],
    icon: info.icon,
  };
}

export function degreeToDirection(deg: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
}
