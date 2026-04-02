import { Pressable, Text, View } from 'react-native';
import { useAppStore } from '@/store/useAppStore';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/colors';

export function LanguageToggle() {
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);

  return (
    <View
      style={{
        flexDirection: 'row',
        borderRadius: 20,
        overflow: 'hidden',
        borderCurve: 'continuous',
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
      }}
    >
      <Pressable
        onPress={() => setLanguage('en')}
        style={{
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 20,
          backgroundColor:
            language === 'en' ? Colors.primary : 'transparent',
          minWidth: 44,
          minHeight: 44,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            color: Colors.white,
            fontFamily: Fonts.bold,
            fontSize: 13,
          }}
        >
          EN
        </Text>
      </Pressable>
      <Pressable
        onPress={() => setLanguage('fr')}
        style={{
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 20,
          backgroundColor:
            language === 'fr' ? Colors.primary : 'transparent',
          minWidth: 44,
          minHeight: 44,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text
          style={{
            color: Colors.white,
            fontFamily: Fonts.bold,
            fontSize: 13,
          }}
        >
          FR
        </Text>
      </Pressable>
    </View>
  );
}
