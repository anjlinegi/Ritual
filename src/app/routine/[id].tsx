import { Alert, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';

import { RitButton, RitCard, RitScreen, RitText } from '@/components/rit';
import { Palette } from '@/constants/theme';
import { formatDuration, totalDurationSec, useRoutines } from '@/lib/routines';

const soon = (title: string) => Alert.alert(title, "Coming soon — we'll build this next.");

export default function RoutineDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getRoutine } = useRoutines();
  const routine = getRoutine(id);

  if (!routine) {
    return (
      <RitScreen>
        <Stack.Screen options={{ title: 'Routine' }} />
        <RitText variant="title">Routine not found</RitText>
        <RitText variant="body" color={Palette.inkMuted}>
          This routine may have been removed.
        </RitText>
      </RitScreen>
    );
  }

  return (
    <RitScreen>
      <Stack.Screen options={{ title: routine.title }} />

      <View style={{ alignItems: 'center', gap: 8, paddingTop: 8 }}>
        <View style={[hero, { backgroundColor: `${routine.accent}33` }]}>
          <RitText style={{ fontSize: 44 }}>{routine.emoji}</RitText>
        </View>
        <RitText variant="display">{routine.title}</RitText>
        <RitText variant="body" color={Palette.inkMuted}>
          {routine.tasks.length} steps · {formatDuration(totalDurationSec(routine))}
        </RitText>
      </View>

      <RitText variant="caption">Steps</RitText>
      <View style={{ gap: 10 }}>
        {routine.tasks.map((t, index) => (
          <RitCard key={t.id}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
              <View style={step}>
                <RitText variant="bodyBold" color={Palette.inkMuted}>
                  {index + 1}
                </RitText>
              </View>
              <RitText variant="heading" style={{ flex: 1 }}>
                {t.title}
              </RitText>
              <RitText
                variant="body"
                color={Palette.inkMuted}
                style={{ fontVariant: ['tabular-nums'] }}>
                {formatDuration(t.durationSec)}
              </RitText>
            </View>
          </RitCard>
        ))}
      </View>

      <RitButton variant="neutral" label="Add step" onPress={() => soon('Add step')} />
      <RitButton label="Start routine" onPress={() => soon('Start routine')} />
    </RitScreen>
  );
}

const hero = {
  width: 84,
  height: 84,
  borderRadius: 24,
  borderCurve: 'continuous',
  alignItems: 'center',
  justifyContent: 'center',
} as const;

const step = {
  width: 34,
  height: 34,
  borderRadius: 17,
  backgroundColor: Palette.surfaceAlt,
  alignItems: 'center',
  justifyContent: 'center',
} as const;
