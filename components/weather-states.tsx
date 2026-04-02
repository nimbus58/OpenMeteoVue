import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/colors';

export function LoadingView({ message }: { message: string }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <ActivityIndicator size="large" color={Colors.white} />
      <Text
        style={{
          color: Colors.white,
          fontFamily: Fonts.semiBold,
          fontSize: 16,
        }}
      >
        {message}
      </Text>
    </View>
  );
}

export function ErrorView({
  message,
  retryLabel,
  onRetry,
}: {
  message: string;
  retryLabel: string;
  onRetry: () => void;
}) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
        gap: 16,
      }}
    >
      <Text style={{ fontSize: 48 }}>{'\u26A0\uFE0F'}</Text>
      <Text
        selectable
        style={{
          color: Colors.white,
          fontFamily: Fonts.semiBold,
          fontSize: 16,
          textAlign: 'center',
        }}
      >
        {message}
      </Text>
      <Pressable
        onPress={onRetry}
        style={({ pressed }) => ({
          backgroundColor: pressed
            ? Colors.turquoise
            : Colors.primary,
          paddingHorizontal: 28,
          paddingVertical: 14,
          borderRadius: 24,
          borderCurve: 'continuous',
          minWidth: 44,
          minHeight: 44,
          alignItems: 'center',
          justifyContent: 'center',
        })}
      >
        <Text
          style={{
            color: Colors.white,
            fontFamily: Fonts.bold,
            fontSize: 16,
          }}
        >
          {retryLabel}
        </Text>
      </Pressable>
    </View>
  );
}
