/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary: '#60646C',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
    backgroundSelected: '#2E3135',
    textSecondary: '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

/**
 * "rit" design system — pastel palette (colorhunt 9fa1ff-b5baff-aee2ff-d9f9df) + tokens.
 * Light-first, soft lavender/mint aesthetic; dark mode can be layered on later.
 */
export const Palette = {
  // Pastel swatches (source palette)
  periwinkle: '#9FA1FF',
  lavender: '#B5BAFF',
  sky: '#AEE2FF',
  mint: '#D9F9DF',
  // Deeper shades for 3D button edges / pressed states
  periwinkleDeep: '#7C7EF0',
  lavenderDeep: '#9499F0',
  skyDeep: '#86CBF2',
  mintDeep: '#AEE8BC',
  // Pastel danger (added to round out the system)
  coral: '#FF9AA8',
  coralDeep: '#F2768A',
  // Cool indigo-tinted neutrals
  ink: '#3A3A5C', // primary text
  inkMuted: '#7C7C9C', // secondary text
  inkFaint: '#B4B4CC', // tertiary text / disabled label
  line: '#E7E7F5', // borders / dividers
  surface: '#FFFFFF', // cards
  surfaceAlt: '#EEEFFF', // subtle fills (selected, step chips)
  background: '#F6F6FF', // screen background
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
} as const;

/** Depth of the 3D bottom edge on rit pressables. */
export const ButtonEdge = 4;
