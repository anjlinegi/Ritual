import {
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { ButtonEdge, Palette, Radius } from '@/constants/theme';

import { RitText } from './rit-text';

export type RitButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  label: string;
  style?: StyleProp<ViewStyle>;
};

export function RitButton({ label, disabled, style, ...rest }: RitButtonProps) {
  return (
    <Pressable disabled={disabled} style={[styles.wrap, style]} {...rest}>
      {({ pressed }) => (
        <View
          style={[
            styles.face,
            { backgroundColor: disabled ? Palette.line : Palette.periwinkle },
            pressed && !disabled && styles.pressed,
          ]}>
          <RitText variant="button" color={Palette.ink}>
            {label}
          </RitText>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: ButtonEdge },
  face: {
    borderRadius: Radius.lg,
    borderCurve: 'continuous',
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: `0px ${ButtonEdge}px 0px ${Palette.periwinkleDeep}`,
  },
  pressed: { transform: [{ translateY: ButtonEdge }], boxShadow: '0px 0px 0px transparent' },
});
