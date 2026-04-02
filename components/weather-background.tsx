import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';

interface WeatherBackgroundProps {
  children: React.ReactNode;
  /** Optional dark tint over the beach image, e.g. "rgba(0,0,0,0.35)" */
  overlayColor?: string;
}

export function WeatherBackground({
  children,
  overlayColor,
}: WeatherBackgroundProps) {
  return (
    <View style={{ flex: 1 }}>
      <Image
        source={require('@/assets/backgrounds/beach_background.png')}
        style={StyleSheet.absoluteFillObject}
        contentFit="cover"
      />
      {overlayColor && (
        <View
          style={[
            StyleSheet.absoluteFillObject,
            { backgroundColor: overlayColor },
          ]}
        />
      )}
      {children}
    </View>
  );
}
