import {FunctionComponent, ReactNode} from 'react'
import {Pressable, StyleProp, StyleSheet, Text, ViewStyle} from 'react-native'
import Gradient from '@/components/Gradient'
import {useThemeColors} from '@/hooks/useThemeColors'

interface GradientButtonProps {
  label: string
  onPress: () => void
  icon?: ReactNode
  // Alleen voor keuzeknoppen (bijvoorbeeld een score): geselecteerd = gradient, anders neutraal.
  // Zonder deze prop is het een gewone actieknop die altijd de gradient heeft.
  selected?: boolean
  style?: StyleProp<ViewStyle>
  accessibilityRole?: 'button' | 'link'
}

const RADIUS = 24

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'stretch',
    minHeight: 76,
    gap: 10,
    paddingVertical: 28,
    paddingHorizontal: 40,
    borderRadius: RADIUS,
  },
  action: {
    // Een achtergrondkleur is nodig om op Android een schaduw te tonen
    backgroundColor: '#008000',
    elevation: 4,
    shadowColor: '#000000',
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
  },
  pressed: {
    opacity: 0.85,
    transform: [{scale: 0.97}],
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    includeFontPadding: false,
  },
})

const GradientButton: FunctionComponent<GradientButtonProps> = ({
  label,
  onPress,
  icon,
  selected,
  style,
  accessibilityRole = 'button',
}) => {
  const colors = useThemeColors()
  const isChoice = selected !== undefined
  const active = selected ?? true

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={label}
      accessibilityState={isChoice ? {selected: active} : undefined}
      style={({pressed}) => [
        styles.button,
        isChoice
          ? {backgroundColor: colors.surface, borderWidth: active ? 0 : 1, borderColor: colors.border}
          : styles.action,
        style,
        pressed && styles.pressed,
      ]}>
      {active && <Gradient corners="all" radius={RADIUS} />}
      {icon}
      <Text style={[styles.label, {color: active ? '#ffffff' : colors.text}]}>{label}</Text>
    </Pressable>
  )
}

export default GradientButton