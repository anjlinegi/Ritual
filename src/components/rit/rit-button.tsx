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

type RitButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'neutral';

const VARIANTS: Record<RitButtonVariant, { face: string; edge: string; text: string }> = {
  primary: { face: Palette.periwinkle, edge: Palette.periwinkleDeep, text: Palette.ink },
  secondary: { face: Palette.sky, edge: Palette.skyDeep, text: Palette.ink },
  success: { face: Palette.mint, edge: Palette.mintDeep, text: Palette.ink },
  danger: { face: Palette.coral, edge: Palette.coralDeep, text: Palette.ink },
  neutral: { face: Palette.surface, edge: Palette.line, text: Palette.ink },
};

export type RitButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  label: string;
  variant?: RitButtonVariant;
  size?: 'md' | 'lg';
  style?: StyleProp<ViewStyle>;
};

export function RitButton({
  label,
  variant = 'primary',
  size = 'lg',
  disabled,
  style,
  ...rest
}: RitButtonProps) {
  const v = VARIANTS[variant];
  const faceColor = disabled ? Palette.line : v.face;
  const edgeColor = disabled ? Palette.inkFaint : v.edge;
  const textColor = disabled ? Palette.inkFaint : v.text;

  return (
    <Pressable disabled={disabled} style={[styles.wrap, style]} {...rest}>
      {({ pressed }) => (
        <View
          style={[
            styles.face,
            size === 'md' && styles.faceMd,
            { backgroundColor: faceColor, boxShadow: `0px ${ButtonEdge}px 0px ${edgeColor}` },
            variant === 'neutral' && styles.neutralBorder,
            pressed && !disabled && styles.pressed,
          ]}>
          <RitText variant="button" color={textColor}>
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
  },
  faceMd: { paddingVertical: 11 },
  neutralBorder: { borderWidth: 2, borderColor: Palette.line },
  pressed: { transform: [{ translateY: ButtonEdge }], boxShadow: '0px 0px 0px transparent' },
});
