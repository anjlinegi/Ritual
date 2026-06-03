import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';

import { RitButton, RitScreen, RitText } from '@/components/rit';
import { Palette, Radius } from '@/constants/theme';
import { useRoutines } from '@/lib/routines';

const EMOJIS = ['✨', '🌅', '🧠', '💪', '🌙', '📚', '🧘', '🏃', '☕️', '🎯'];
const ACCENTS = [Palette.periwinkle, Palette.sky, Palette.mint, Palette.lavender, Palette.coral];

export default function NewRoutineScreen() {
  const router = useRouter();
  const { addRoutine } = useRoutines();
  const [title, setTitle] = useState('');
  const [emoji, setEmoji] = useState<string>(EMOJIS[0]);
  const [accent, setAccent] = useState<string>(ACCENTS[0]);
  const [nameFocused, setNameFocused] = useState(false);

  const canCreate = title.trim().length > 0;

  const onCreate = () => {
    if (!canCreate) return;
    addRoutine({ title, emoji, accent });
    router.back();
  };

  return (
    <RitScreen contentContainerStyle={{ gap: 24 }}>
      <Stack.Screen options={{ title: 'New routine' }} />

      <View style={{ gap: 10 }}>
        <RitText variant="caption">Name</RitText>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. Morning Routine"
          placeholderTextColor={Palette.inkFaint}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={onCreate}
          onFocus={() => setNameFocused(true)}
          onBlur={() => setNameFocused(false)}
          style={{
            borderWidth: 2,
            borderColor: nameFocused ? Palette.periwinkle : Palette.line,
            borderRadius: Radius.lg,
            borderCurve: 'continuous',
            backgroundColor: Palette.surface,
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 18,
            fontWeight: '600',
            color: Palette.ink,
          }}
        />
      </View>

      <View style={{ gap: 10 }}>
        <RitText variant="caption">Icon</RitText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {EMOJIS.map((option) => {
            const selected = option === emoji;
            return (
              <Pressable
                key={option}
                onPress={() => setEmoji(option)}
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  borderCurve: 'continuous',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderWidth: 2,
                  borderColor: selected ? Palette.periwinkle : Palette.line,
                  backgroundColor: selected ? Palette.surfaceAlt : Palette.surface,
                }}>
                <RitText style={{ fontSize: 26 }}>{option}</RitText>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ gap: 10 }}>
        <RitText variant="caption">Color</RitText>
        <View style={{ flexDirection: 'row', gap: 14 }}>
          {ACCENTS.map((option) => {
            const selected = option === accent;
            return (
              <Pressable
                key={option}
                onPress={() => setAccent(option)}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: option,
                  borderWidth: 4,
                  borderColor: selected ? `${option}66` : 'transparent',
                }}
              />
            );
          })}
        </View>
      </View>

      <RitButton label="Create routine" disabled={!canCreate} onPress={onCreate} />
    </RitScreen>
  );
}
