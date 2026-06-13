import type { RefObject } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { BlurView } from 'expo-blur';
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

export type FloatingTabBarProps = { blurTarget: RefObject<View | null> };

export function FloatingTabBar({ blurTarget }: FloatingTabBarProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const segments = useSegments() as string[];
  const activeKey = segments.includes('settings') ? 'settings' : 'home';

  return (
    <View style={[styles.wrap, { paddingBottom: insets.bottom + 14 }]}>
      <View style={styles.barShadow}>
        <View style={styles.barClip}>
          <BlurView
            tint="light"
            intensity={64}
            blurMethod="dimezisBlurView"
            blurTarget={blurTarget}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.tint} />
          <View style={styles.row}>
            <TabButton
              item={ITEMS[0]}
              active={activeKey === ITEMS[0].key}
              onPress={() => router.navigate(ITEMS[0].href)}
            />
            <View style={styles.fabSlot} />
            <TabButton
              item={ITEMS[1]}
              active={activeKey === ITEMS[1].key}
              onPress={() => router.navigate(ITEMS[1].href)}
            />
          </View>
        </View>
      </View>

      <View style={styles.fabRow}>
        <Pressable
          accessibilityLabel="Create routine"
          onPress={() => router.push('/routine/new')}
          style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}>
          <Ionicons name="add" size={32} color={Palette.surface} />
        </Pressable>
      </View>
    </View>
  );
}

function TabButton({
  item,
  active,
  onPress,
}: {
  item: TabItem;
  active: boolean;
  onPress: () => void;
}) {
  const color = active ? Palette.periwinkleDeep : Palette.inkMuted;
  return (
    <Pressable onPress={onPress} hitSlop={6} style={styles.tab}>
      <View style={[styles.tabInner, active && styles.tabInnerActive]}>
        <Ionicons name={active ? item.iconActive : item.icon} size={23} color={color} />
        <RitText style={[styles.label, { color }]}>{item.label}</RitText>
      </View>
    </Pressable>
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
  barShadow: {
    width: '90%',
    maxWidth: 400,
    borderRadius: 30,
    boxShadow: '0px 10px 28px rgba(124, 126, 240, 0.30)',
  },
  barClip: {
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.65)',
    height: 62,
    justifyContent: 'center',
  },
  tint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(246, 247, 255, 0.45)',
  },
  row: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10 },
  fabSlot: { width: 72 },
  tab: { flex: 1, alignItems: 'center' },
  tabInner: {
    alignItems: 'center',
    gap: 2,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  tabInnerActive: { backgroundColor: 'rgba(159, 161, 255, 0.16)' },
  label: { fontSize: 11, lineHeight: 13, fontWeight: '800', letterSpacing: 0.3 },
  fabRow: {
    position: 'absolute',
    top: -20,
    left: 0,
    right: 0,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  fab: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: Palette.periwinkle,
    experimental_backgroundImage: `linear-gradient(160deg, ${Palette.periwinkle}, ${Palette.periwinkleDeep})`,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: Palette.background,
    boxShadow: '0px 10px 20px rgba(124, 126, 240, 0.5)',
  },
  fabPressed: { transform: [{ translateY: 2 }], boxShadow: '0px 5px 12px rgba(124, 126, 240, 0.45)' },
});
