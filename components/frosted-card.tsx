import { View, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

interface FrostedCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  padding?: number;
  /** "light" = white overlay (default), "dark" = darker overlay for better contrast */
  tint?: 'light' | 'dark';
}

export function FrostedCard({
  children,
  style,
  intensity = 40,
  padding = 16,
  tint = 'light',
}: FrostedCardProps) {
  const bgColor =
    tint === 'dark'
      ? 'rgba(0, 0, 0, 0.35)'
      : 'rgba(255, 255, 255, 0.2)';

  return (
    <View
      style={[
        {
          borderRadius: 16,
          overflow: 'hidden' as const,
          borderCurve: 'continuous',
        },
        style,
      ]}
    >
      <BlurView intensity={intensity} tint={tint}>
        <View
          style={{
            padding,
            backgroundColor: bgColor,
          }}
        >
          {children}
        </View>
      </BlurView>
    </View>
  );
}
