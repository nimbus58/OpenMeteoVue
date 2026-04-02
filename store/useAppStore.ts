import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchWeather } from '@/services/weather-api';
import { getCurrentLocation } from '@/services/location';
import type { WeatherStore } from './types';

export const useAppStore = create<WeatherStore>()(
  persist(
    (set) => ({
      currentWeather: null,
      hourlyForecast: [],
      dailyForecast: [],
      location: null,
      language: 'en',
      lastUpdated: null,
      isLoading: false,
      error: null,

      fetchWeatherData: async () => {
        set({ isLoading: true, error: null });
        try {
          const location = await getCurrentLocation();
          set({ location });

          const { currentWeather, hourlyForecast, dailyForecast } =
            await fetchWeather({
              latitude: location.lat,
              longitude: location.lon,
            });

          set({
            currentWeather,
            hourlyForecast,
            dailyForecast,
            lastUpdated: Date.now(),
            isLoading: false,
          });
        } catch (err) {
          set({
            error:
              err instanceof Error ? err.message : 'Failed to fetch weather',
            isLoading: false,
          });
        }
      },

      setLanguage: (lang) => set({ language: lang }),

      toggleLanguage: () =>
        set((state) => ({
          language: state.language === 'en' ? 'fr' : 'en',
        })),
    }),
    {
      name: 'openmeteo-vue-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        language: state.language,
        location: state.location,
        currentWeather: state.currentWeather,
        hourlyForecast: state.hourlyForecast,
        dailyForecast: state.dailyForecast,
        lastUpdated: state.lastUpdated,
      }),
    }
  )
);
