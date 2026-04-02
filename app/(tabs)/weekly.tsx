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
import { getWeatherInfo } from '@/constants/weather-codes';
import { WeatherBackground } from '@/components/weather-background';
import { FrostedCard } from '@/components/frosted-card';
import { WeatherIcon } from '@/components/weather-icon';
import { LanguageToggle } from '@/components/language-toggle';
import { LoadingView, ErrorView } from '@/components/weather-states';

function isToday(dateStr: string): boolean {
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  return dateStr === todayStr;
}

function getDayName(dateStr: string, language: 'en' | 'fr'): string {
  // Parse as local date to avoid timezone offset issues
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return translations[language].days[date.getDay()];
}

export default function WeeklyScreen() {
  const insets = useSafeAreaInsets();
  const dailyForecast = useAppStore((s) => s.dailyForecast);
  const language = useAppStore((s) => s.language);
  const isLoading = useAppStore((s) => s.isLoading);
  const error = useAppStore((s) => s.error);
  const fetchWeatherData = useAppStore((s) => s.fetchWeatherData);
  const t = translations[language];

  const onRefresh = useCallback(() => {
    fetchWeatherData();
  }, [fetchWeatherData]);

  const darkOverlay = 'rgba(0, 0, 0, 0.35)';

  if (isLoading && dailyForecast.length === 0) {
    return (
      <WeatherBackground overlayColor={darkOverlay}>
        <LoadingView message={t.loading} />
      </WeatherBackground>
    );
  }

  if (error && dailyForecast.length === 0) {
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

  if (dailyForecast.length === 0) {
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
          paddingHorizontal: 16,
          gap: 10,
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
            paddingHorizontal: 4,
            marginBottom: 6,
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
            {t.sevenDayForecast}
          </Text>
          <LanguageToggle />
        </View>

        {/* Day Rows */}
        {dailyForecast.map((day) => {
          const today = isToday(day.date);
          const dayName = getDayName(day.date, language);
          const { description } = getWeatherInfo(
            day.weatherCode,
            language
          );

          return (
            <FrostedCard key={day.date} padding={14} tint="dark">
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                {/* Day Name */}
                <View style={{ width: 52 }}>
                  <Text
                    style={{
                      color: Colors.white,
                      fontFamily: Fonts.bold,
                      fontSize: 15,
                    }}
                  >
                    {dayName}
                  </Text>
                  {today && (
                    <Text
                      style={{
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontFamily: Fonts.regular,
                        fontSize: 10,
                      }}
                    >
                      ({t.today})
                    </Text>
                  )}
                </View>

                {/* Weather Icon */}
                <WeatherIcon
                  code={day.weatherCode}
                  size={30}
                  animated={false}
                />

                {/* Description + Precip */}
                <View style={{ flex: 1, gap: 2 }}>
                  <Text
                    style={{
                      color: Colors.white,
                      fontFamily: Fonts.semiBold,
                      fontSize: 13,
                    }}
                    numberOfLines={1}
                  >
                    {description}
                  </Text>
                  <Text
                    style={{
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontFamily: Fonts.regular,
                      fontSize: 11,
                    }}
                  >
                    {'\uD83D\uDCA7'} {day.precipitationSum}mm
                  </Text>
                </View>

                {/* High / Low Temps */}
                <View style={{ alignItems: 'flex-end' }}>
                  <Text
                    selectable
                    style={{
                      color: Colors.white,
                      fontFamily: Fonts.bold,
                      fontSize: 14,
                      fontVariant: ['tabular-nums'],
                    }}
                  >
                    H: {Math.round(day.maxTemp)}{'\u00B0'}C
                  </Text>
                  <Text
                    selectable
                    style={{
                      color: 'rgba(255, 255, 255, 0.75)',
                      fontFamily: Fonts.regular,
                      fontSize: 12,
                      fontVariant: ['tabular-nums'],
                    }}
                  >
                    L: {Math.round(day.minTemp)}{'\u00B0'}C
                  </Text>
                </View>
              </View>
            </FrostedCard>
          );
        })}
      </ScrollView>
    </WeatherBackground>
  );
}
