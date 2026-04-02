import { useCallback } from 'react';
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
import { WeatherBackground } from '@/components/weather-background';
import { FrostedCard } from '@/components/frosted-card';
import { WeatherIcon } from '@/components/weather-icon';
import { LanguageToggle } from '@/components/language-toggle';
import { LoadingView, ErrorView } from '@/components/weather-states';

function formatHourlyTime(isoString: string): string {
  const date = new Date(isoString);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export default function HourlyScreen() {
  const insets = useSafeAreaInsets();
  const hourlyForecast = useAppStore((s) => s.hourlyForecast);
  const language = useAppStore((s) => s.language);
  const isLoading = useAppStore((s) => s.isLoading);
  const error = useAppStore((s) => s.error);
  const fetchWeatherData = useAppStore((s) => s.fetchWeatherData);
  const t = translations[language];

  const onRefresh = useCallback(() => {
    fetchWeatherData();
  }, [fetchWeatherData]);

  const darkOverlay = 'rgba(0, 0, 0, 0.35)';

  if (isLoading && hourlyForecast.length === 0) {
    return (
      <WeatherBackground overlayColor={darkOverlay}>
        <LoadingView message={t.loading} />
      </WeatherBackground>
    );
  }

  if (error && hourlyForecast.length === 0) {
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

  if (hourlyForecast.length === 0) {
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
          gap: 24,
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
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
          }}
        >
          <Text
            style={{
              fontSize: 26,
              color: Colors.white,
              fontFamily: Fonts.extraBold,
              textShadowColor: 'rgba(0, 0, 0, 0.15)',
              textShadowOffset: { width: 0, height: 1 },
              textShadowRadius: 4,
            }}
          >
            {t.hourlyForecast}
          </Text>
          <LanguageToggle />
        </View>

        {/* Hourly Cards - Horizontal Scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            paddingHorizontal: 16,
            gap: 12,
          }}
        >
          {hourlyForecast.map((item) => (
            <FrostedCard
              key={item.time}
              style={{ width: 105 }}
              padding={14}
              tint="dark"
            >
              <View style={{ alignItems: 'center', gap: 8 }}>
                <Text
                  style={{
                    color: Colors.white,
                    fontFamily: Fonts.semiBold,
                    fontSize: 14,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  {formatHourlyTime(item.time)}
                </Text>

                <WeatherIcon
                  code={item.weatherCode}
                  size={34}
                  animated={false}
                  isNight={item.isNight}
                />

                <Text
                  selectable
                  style={{
                    color: Colors.white,
                    fontFamily: Fonts.bold,
                    fontSize: 20,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  {Math.round(item.temperature)}{'\u00B0'}C
                </Text>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 3,
                  }}
                >
                  <Text style={{ fontSize: 12 }}>{'\uD83D\uDCA7'}</Text>
                  <Text
                    style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontSize: 12,
                      fontFamily: Fonts.regular,
                      fontVariant: ['tabular-nums'],
                    }}
                  >
                    {item.precipitationProbability}%
                  </Text>
                </View>
              </View>
            </FrostedCard>
          ))}
        </ScrollView>
      </ScrollView>
    </WeatherBackground>
  );
}
