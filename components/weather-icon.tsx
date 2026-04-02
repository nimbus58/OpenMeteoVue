import { useEffect } from 'react';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { weatherCodes } from '@/constants/weather-codes';

interface WeatherIconProps {
  code: number;
  size?: number;
  animated?: boolean;
}

export function WeatherIcon({
  code,
  size = 64,
  animated = true,
}: WeatherIconProps) {
  const translateY = useSharedValue(0);
  const info = weatherCodes[code] ?? weatherCodes[0];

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
      {info.icon}
    </Animated.Text>
  );
}
