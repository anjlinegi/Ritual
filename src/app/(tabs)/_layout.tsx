import { useRef } from 'react';
import { View } from 'react-native';
import { BlurTargetView } from 'expo-blur';
import { Tabs } from 'expo-router';

import { FloatingTabBar } from '@/components/rit';

export default function TabsLayout() {
  // Single blur target wrapping all tab content; the floating bar samples it
  // for a real frosted-glass backdrop (required for blur on Android).
  const blurTarget = useRef<View | null>(null);

  return (
    <View style={{ flex: 1 }}>
      <BlurTargetView ref={blurTarget} style={{ flex: 1 }}>
        <Tabs tabBar={() => null} screenOptions={{ headerShown: false }}>
          <Tabs.Screen name="(home)" options={{ title: 'Routines' }} />
          <Tabs.Screen name="settings" options={{ title: 'Settings' }} />
        </Tabs>
      </BlurTargetView>
      <FloatingTabBar blurTarget={blurTarget} />
    </View>
  );
}
