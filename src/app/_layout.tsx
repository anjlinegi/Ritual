import { DefaultTheme, Stack, ThemeProvider } from 'expo-router';

import { Palette } from '@/constants/theme';
import { RoutinesProvider } from '@/lib/routines';

const RitNavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Palette.periwinkleDeep,
    background: Palette.background,
    card: Palette.surface,
    text: Palette.ink,
    border: Palette.line,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={RitNavTheme}>
      <RoutinesProvider>
        <Stack
          screenOptions={{
            headerShadowVisible: false,
            headerTintColor: Palette.periwinkleDeep,
            headerStyle: { backgroundColor: Palette.background },
            headerTitleStyle: { color: Palette.ink },
            contentStyle: { backgroundColor: Palette.background },
          }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="routine/[id]" options={{ title: 'Routine' }} />
          <Stack.Screen
            name="routine/new"
            options={{ presentation: 'modal', title: 'New routine' }}
          />
        </Stack>
      </RoutinesProvider>
    </ThemeProvider>
  );
}
