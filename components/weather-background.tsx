import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';

interface WeatherBackgroundProps {
  children: React.ReactNode;
}

export function WeatherBackground({ children }: WeatherBackgroundProps) {
  return (
    <View style={{ flex: 1 }}>
      <Image
        source={require('@/assets/backgrounds/beach_background.png')}
        style={StyleSheet.absoluteFillObject}
        contentFit="cover"
      />
      {children}
    </View>
  );
}
