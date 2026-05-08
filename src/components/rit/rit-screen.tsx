import { ScrollView, StyleSheet, type ScrollViewProps } from 'react-native';

import { Palette } from '@/constants/theme';

/**
 * Standard scrollable screen container for rit. Handles safe-area insets
 * automatically and applies the default content padding/gap. Tab screens
 * pass extra `contentContainerStyle={{ paddingBottom }}` to clear the
 * floating nav.
 */
export function RitScreen({ style, contentContainerStyle, children, ...rest }: ScrollViewProps) {
  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      keyboardShouldPersistTaps="handled"
      style={[styles.screen, style]}
      contentContainerStyle={[styles.content, contentContainerStyle]}
      {...rest}>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: Palette.background },
  content: { padding: 20, gap: 16, paddingBottom: 32 },
});
