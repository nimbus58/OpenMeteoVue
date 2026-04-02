import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '@/store/useAppStore';
import { translations } from '@/constants/translations';
import { Colors } from '@/constants/colors';
import { Fonts } from '@/constants/Typography';
import { degreeToDirection } from '@/constants/weather-codes';
import { WeatherBackground } from '@/components/weather-background';
import { FrostedCard } from '@/components/frosted-card';
import { WeatherIcon } from '@/components/weather-icon';
import { LanguageToggle } from '@/components/language-toggle';
import { LoadingView, ErrorView } from '@/components/weather-states';

function formatCurrentTime(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function MetricItem({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <View
      style={{
        width: '50%',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 8,
        paddingHorizontal: 4,
      }}
    >
      <Text style={{ fontSize: 22 }}>{icon}</Text>
      <View style={{ flex: 1 }}>
        <Text
          style={{
            color: 'rgba(255, 255, 255, 0.7)',
            fontSize: 11,
            fontFamily: Fonts.regular,
          }}
        >
          {label}
        </Text>
        <Text
          selectable
          style={{
            color: Colors.white,
            fontSize: 14,
            fontFamily: Fonts.bold,
            fontVariant: ['tabular-nums'],
          }}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

export default function CurrentWeatherScreen() {
  const insets = useSafeAreaInsets();
  const currentWeather = useAppStore((s) => s.currentWeather);
  const location = useAppStore((s) => s.location);
  const language = useAppStore((s) => s.language);
  const isLoading = useAppStore((s) => s.isLoading);
  const error = useAppStore((s) => s.error);
  const fetchWeatherData = useAppStore((s) => s.fetchWeatherData);
  const t = translations[language];

  const [currentTime, setCurrentTime] = useState(formatCurrentTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(formatCurrentTime());
    }, 30_000);
    return () => clearInterval(interval);
  }, []);

  const onRefresh = useCallback(() => {
    fetchWeatherData();
  }, [fetchWeatherData]);

  const darkOverlay = 'rgba(0, 0, 0, 0.35)';

  // Loading state (no cached data)
  if (isLoading && !currentWeather) {
    return (
      <WeatherBackground overlayColor={darkOverlay}>
        <LoadingView message={t.loading} />
      </WeatherBackground>
    );
  }

  // Error state (no cached data)
  if (error && !currentWeather) {
    return (
      <WeatherBackground overlayColor={darkOverlay}>
        <ErrorView
          message={error}
          retryLabel={t.retry}
          onRetry={onRefresh}
        />
      </WeatherBackground>
    );
  }

  // Still waiting for first data
  if (!currentWeather) {
    return (
      <WeatherBackground overlayColor={darkOverlay}>
        <LoadingView message={t.loading} />
      </WeatherBackground>
    );
  }

  return (
    <WeatherBackground overlayColor={darkOverlay}>
      <ScrollView
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: 80 + insets.bottom,
          paddingHorizontal: 20,
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={onRefresh}
            tintColor={Colors.white}
            colors={[Colors.primary]}
          />
        }
      >
        {/* Language Toggle */}
        <View style={{ alignItems: 'flex-end' }}>
          <LanguageToggle />
        </View>

        {/* Location & Time */}
        <View style={{ alignItems: 'center', marginTop: 20 }}>
          <Text
            selectable
            style={{
              color: Colors.white,
              fontSize: 20,
              fontFamily: Fonts.semiBold,
              textAlign: 'center',
              textShadowColor: 'rgba(0, 0, 0, 0.15)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 4,
            }}
          >
            {location?.cityName ?? '...'}
          </Text>
          <Text
            style={{
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: 16,
              fontFamily: Fonts.regular,
              marginTop: 4,
              fontVariant: ['tabular-nums'],
            }}
          >
            {currentTime}
          </Text>
        </View>

        {/* Weather Icon */}
        <View style={{ alignItems: 'center', marginTop: 20 }}>
          <WeatherIcon code={currentWeather.weatherCode} size={80} />
        </View>

        {/* Temperature */}
        <Text
          selectable
          style={{
            textAlign: 'center',
            color: Colors.white,
            fontSize: 76,
            fontFamily: Fonts.extraBold,
            marginTop: 4,
            textShadowColor: 'rgba(0, 0, 0, 0.1)',
            textShadowOffset: { width: 0, height: 2 },
            textShadowRadius: 8,
            fontVariant: ['tabular-nums'],
          }}
        >
          {Math.round(currentWeather.temperature)}{'\u00B0'}C
        </Text>

        {/* Metrics Card */}
        <FrostedCard style={{ marginTop: 20 }} tint="dark">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            <MetricItem
              icon={'\uD83C\uDF21\uFE0F'}
              label={t.airTemp}
              value={`${Math.round(currentWeather.temperature)}\u00B0C`}
            />
            <MetricItem
              icon={'\uD83D\uDD3D'}
              label={t.pressure}
              value={`${Math.round(currentWeather.pressure)} hPa`}
            />
            <MetricItem
              icon={'\u2601\uFE0F'}
              label={t.cloudCover}
              value={`${currentWeather.cloudCover}%`}
            />
            <MetricItem
              icon={'\uD83E\uDDED'}
              label={t.direction}
              value={`${currentWeather.windDirection}\u00B0 ${degreeToDirection(currentWeather.windDirection)}`}
            />
            <MetricItem
              icon={'\uD83D\uDCA8'}
              label={t.speed}
              value={`${currentWeather.windSpeed} km/h`}
            />
            <MetricItem
              icon={'\uD83D\uDCA7'}
              label={t.humidity}
              value={`${currentWeather.humidity}%`}
            />
            <MetricItem
              icon={'\uD83C\uDF27\uFE0F'}
              label={t.precipitation}
              value={`${currentWeather.precipitation} mm`}
            />
            <MetricItem
              icon={'\uD83D\uDC41\uFE0F'}
              label={t.visibility}
              value={`${currentWeather.visibility.toFixed(1)} km`}
            />
          </View>
        </FrostedCard>
      </ScrollView>
    </WeatherBackground>
  );
}
