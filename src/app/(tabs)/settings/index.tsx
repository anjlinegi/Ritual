import { useState } from 'react';
import { Switch, View } from 'react-native';

import { RitCard, RitScreen, RitText } from '@/components/rit';
import { Palette } from '@/constants/theme';

function ToggleRow({
  title,
  subtitle,
  value,
  onValueChange,
  divider,
}: {
  title: string;
  subtitle?: string;
  value: boolean;
  onValueChange: (next: boolean) => void;
  divider?: boolean;
}) {
  return (
    <View>
      <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <RitText variant="bodyBold">{title}</RitText>
          {subtitle ? (
            <RitText variant="body" color={Palette.inkMuted}>
              {subtitle}
            </RitText>
          ) : null}
        </View>
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ true: Palette.periwinkle, false: Palette.line }}
          thumbColor={Palette.surface}
        />
      </View>
      {divider ? (
        <View style={{ height: 2, backgroundColor: Palette.line, marginHorizontal: 16 }} />
      ) : null}
    </View>
  );
}

function InfoRow({ title, value }: { title: string; value: string }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
      <RitText variant="bodyBold" style={{ flex: 1 }}>
        {title}
      </RitText>
      <RitText variant="body" color={Palette.inkMuted} selectable>
        {value}
      </RitText>
    </View>
  );
}

export default function SettingsScreen() {
  const [sound, setSound] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [reminders, setReminders] = useState(false);

  return (
    <RitScreen contentContainerStyle={{ paddingBottom: 120 }}>
      <RitText variant="caption">Preferences</RitText>
      <RitCard style={{ padding: 0 }}>
        <ToggleRow title="Sound effects" value={sound} onValueChange={setSound} divider />
        <ToggleRow title="Haptics" value={haptics} onValueChange={setHaptics} divider />
        <ToggleRow
          title="Daily reminders"
          subtitle="Get nudged to run your routines"
          value={reminders}
          onValueChange={setReminders}
        />
      </RitCard>

      <RitText variant="caption">About</RitText>
      <RitCard style={{ padding: 0 }}>
        <InfoRow title="Version" value="1.0.0" />
      </RitCard>
    </RitScreen>
  );
}
