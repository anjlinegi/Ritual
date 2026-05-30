import { Stack } from 'expo-router';

import { Palette } from '@/constants/theme';

export default function SettingsStackLayout() {
  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        headerStyle: { backgroundColor: Palette.background },
        headerTitleStyle: { color: Palette.ink },
        contentStyle: { backgroundColor: Palette.background },
      }}>
      <Stack.Screen name="index" options={{ title: 'Settings', headerLargeTitle: true }} />
    </Stack>
  );
}
