import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter, useSegments } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Palette } from '@/constants/theme';

import { RitText } from './rit-text';

type IoniconName = keyof typeof Ionicons.glyphMap;

type TabItem = {
  key: string;
  href: '/' | '/settings';
  label: string;
  icon: IoniconName;
  iconActive: IoniconName;
};

const ITEMS: TabItem[] = [
  { key: 'home', href: '/', label: 'Routines', icon: 'albums-outline', iconActive: 'albums' },
  {
    key: 'settings',
    href: '/settings',
    label: 'Settings',
    icon: 'settings-outline',
    iconActive: 'settings',
  },
];

export function FloatingTabBar() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const segments = useSegments() as string[];
  const activeKey = segments.includes('settings') ? 'settings' : 'home';

  return (
    <View style={[styles.wrap, { paddingBottom: insets.bottom + 14 }]}>
      <View style={styles.bar}>
        <View style={styles.row}>
          {ITEMS.map((item) => {
            const active = activeKey === item.key;
            const color = active ? Palette.periwinkleDeep : Palette.inkMuted;
            return (
              <Pressable
                key={item.key}
                onPress={() => router.navigate(item.href)}
                hitSlop={6}
                style={styles.tab}>
                <Ionicons name={active ? item.iconActive : item.icon} size={23} color={color} />
                <RitText style={[styles.label, { color }]}>{item.label}</RitText>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  bar: {
    width: '90%',
    maxWidth: 400,
    borderRadius: 30,
    height: 62,
    justifyContent: 'center',
    backgroundColor: Palette.surface,
    boxShadow: '0px 10px 28px rgba(124, 126, 240, 0.30)',
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10 },
  tab: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 6 },
  label: { fontSize: 11, lineHeight: 13, fontWeight: '800', letterSpacing: 0.3 },
});
