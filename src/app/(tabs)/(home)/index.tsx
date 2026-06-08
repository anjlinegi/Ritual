import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';
import { useRouter } from 'expo-router';

import { RitButton, RitCard, RitScreen, RitText } from '@/components/rit';
import { Palette } from '@/constants/theme';
import { formatDuration, totalDurationSec, useRoutines } from '@/lib/routines';

export default function RoutinesScreen() {
  const router = useRouter();
  const { routines } = useRoutines();

  if (routines.length === 0) {
    return (
      <RitScreen contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={{ alignItems: 'center', gap: 10, paddingVertical: 48 }}>
          <RitText style={{ fontSize: 52 }}>🌱</RitText>
          <RitText variant="title">No routines yet</RitText>
          <RitText variant="body" color={Palette.inkMuted} style={{ textAlign: 'center' }}>
            Build your first ritual and start showing up every day.
          </RitText>
          <RitButton
            label="Create your first routine"
            onPress={() => router.push('/routine/new')}
            style={{ alignSelf: 'stretch', marginTop: 8 }}
          />
        </View>
      </RitScreen>
    );
  }

  return (
    <RitScreen contentContainerStyle={{ paddingBottom: 120 }}>
      <View style={{ gap: 12 }}>
        {routines.map((routine) => (
          <RitCard
            key={routine.id}
            onPress={() => router.push({ pathname: '/routine/[id]', params: { id: routine.id } })}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={[iconBox, { backgroundColor: `${routine.accent}33` }]}>
                <RitText style={{ fontSize: 26 }}>{routine.emoji}</RitText>
              </View>
              <View style={{ flex: 1, gap: 2 }}>
                <RitText variant="heading">{routine.title}</RitText>
                <RitText variant="body" color={Palette.inkMuted}>
                  {routine.tasks.length} steps · {formatDuration(totalDurationSec(routine))}
                </RitText>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Palette.inkFaint} />
            </View>
          </RitCard>
        ))}
      </View>
    </RitScreen>
  );
}

const iconBox = {
  width: 52,
  height: 52,
  borderRadius: 14,
  borderCurve: 'continuous',
  alignItems: 'center',
  justifyContent: 'center',
} as const;
