import {
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewProps,
  type ViewStyle,
} from 'react-native';

import { Palette, Radius } from '@/constants/theme';

export type RitCardProps = ViewProps & {
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function RitCard({ onPress, style, children, ...rest }: RitCardProps) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.card, pressed && styles.pressed, style]}>
        {children}
      </Pressable>
    );
  }

  return (
    <View style={[styles.card, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.surface,
    borderRadius: Radius.lg,
    borderCurve: 'continuous',
    borderWidth: 2,
    borderColor: Palette.line,
    padding: 16,
    boxShadow: '0px 6px 16px rgba(124, 126, 240, 0.10)',
  },
  pressed: { backgroundColor: Palette.surfaceAlt, transform: [{ scale: 0.99 }] },
});
