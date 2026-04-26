import { StyleSheet, Text, type TextProps } from 'react-native';

import { Palette } from '@/constants/theme';

type RitTextVariant = 'display' | 'title' | 'heading' | 'body' | 'bodyBold' | 'caption' | 'button';

export type RitTextProps = TextProps & {
  variant?: RitTextVariant;
  color?: string;
};

// Rounded system font on iOS; Android falls back to the default sans.
const ROUNDED = process.env.EXPO_OS === 'ios' ? 'ui-rounded' : undefined;

export function RitText({ variant = 'body', color, style, ...rest }: RitTextProps) {
  return <Text style={[styles.base, styles[variant], color ? { color } : null, style]} {...rest} />;
}

const styles = StyleSheet.create({
  base: { color: Palette.ink, fontFamily: ROUNDED },
  display: { fontSize: 28, lineHeight: 34, fontWeight: '800' },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '800' },
  heading: { fontSize: 18, lineHeight: 23, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 22, fontWeight: '600' },
  bodyBold: { fontSize: 16, lineHeight: 22, fontWeight: '700' },
  caption: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: Palette.inkMuted,
  },
  button: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
});
