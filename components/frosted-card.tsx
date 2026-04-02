import { View, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

interface FrostedCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
  padding?: number;
}

export function FrostedCard({
  children,
  style,
  intensity = 40,
  padding = 16,
}: FrostedCardProps) {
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
      <BlurView intensity={intensity} tint="light">
        <View
          style={{
            padding,
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
          }}
        >
          {children}
        </View>
      </BlurView>
    </View>
  );
}
