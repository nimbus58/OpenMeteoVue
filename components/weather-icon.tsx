import { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { getWeatherIcon } from '@/constants/weather-codes';

interface WeatherIconProps {
  code: number;
  size?: number;
  animated?: boolean;
  /** When true, uses a night-appropriate icon variant */
  isNight?: boolean;
}

export function WeatherIcon({
  code,
  size = 64,
  animated = true,
  isNight = false,
}: WeatherIconProps) {
  const translateY = useSharedValue(0);
  const icon = getWeatherIcon(code, isNight);

  useEffect(() => {
    if (animated) {
      translateY.value = withRepeat(
        withSequence(
          withTiming(-6, {
            duration: 2000,
            easing: Easing.inOut(Easing.ease),
          }),
          withTiming(6, {
            duration: 2000,
            easing: Easing.inOut(Easing.ease),
          })
        ),
        -1,
        true
      );
    } else {
      translateY.value = 0;
    }
  }, [animated, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.Text
      style={[{ fontSize: size, textAlign: 'center' }, animatedStyle]}
    >
      {icon}
    </Animated.Text>
  );
}
