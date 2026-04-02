import * as Location from 'expo-location';

export interface LocationData {
  lat: number;
  lon: number;
  cityName: string;
}

const DEFAULT_LOCATION: LocationData = {
  lat: 34.0195,
  lon: -118.4912,
  cityName: 'Santa Monica Beach, CA',
};

export async function getCurrentLocation(): Promise<LocationData> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      return DEFAULT_LOCATION;
    }

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });

    const { latitude, longitude } = location.coords;
    const cityName = await reverseGeocode(latitude, longitude);

    return { lat: latitude, lon: longitude, cityName };
  } catch {
    return DEFAULT_LOCATION;
  }
}

async function reverseGeocode(lat: number, lon: number): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=10`,
      {
        headers: {
          'User-Agent': 'OpenMeteoVue/1.0 (weather-app)',
        },
      }
    );

    if (!response.ok) throw new Error('Geocoding failed');

    const data = await response.json();
    const city =
      data.address?.city ||
      data.address?.town ||
      data.address?.village ||
      data.address?.municipality ||
      data.address?.hamlet;
    const state = data.address?.state;
    const country = data.address?.country_code?.toUpperCase();

    if (city && state) return `${city}, ${state}`;
    if (city && country) return `${city}, ${country}`;
    if (city) return city;
    return DEFAULT_LOCATION.cityName;
  } catch {
    return DEFAULT_LOCATION.cityName;
  }
}
