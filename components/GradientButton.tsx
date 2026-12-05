import {FunctionComponent, ReactNode} from 'react'
import {ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native'
import {LinearGradient} from 'expo-linear-gradient'
import {GRADIENT_COLORS, GRADIENT_END, GRADIENT_START} from '@/components/Gradient'
import {useThemeColors} from '@/hooks/useThemeColors'

type ButtonSize = 'large' | 'compact'

interface GradientButtonProps {
  label: string
  onPress: () => void
  icon?: ReactNode
  // Alleen voor keuzeknoppen (bijvoorbeeld een score): geselecteerd = gradient, anders neutraal.
  // Zonder deze prop is het een gewone actieknop die altijd de gradient heeft.
  selected?: boolean
  // 'large' voor acties, 'compact' voor keuzeknoppen in een rij of raster
  size?: ButtonSize
  loading?: boolean
  disabled?: boolean
  style?: StyleProp<ViewStyle>
  accessibilityRole?: 'button' | 'link'
}

const SIZES: Record<ButtonSize, {height: number; paddingHorizontal: number; radius: number}> = {
  large: {height: 56, paddingHorizontal: 24, radius: 28},
  compact: {height: 48, paddingHorizontal: 8, radius: 14},
}

const styles = StyleSheet.create({
  action: {
    alignSelf: 'stretch',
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
  disabled: {
    opacity: 0.5,
  },
  content: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    flexShrink: 1,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
})

const GradientButton: FunctionComponent<GradientButtonProps> = ({
  label,
  onPress,
  icon,
  selected,
  size = 'large',
  loading = false,
  disabled = false,
  style,
  accessibilityRole = 'button',
}) => {
  const colors = useThemeColors()
  const {height, paddingHorizontal, radius} = SIZES[size]
  const isChoice = selected !== undefined
  const active = selected ?? true
  const contentStyle = [styles.content, {height, paddingHorizontal, borderRadius: radius}]

  const inner = loading ? (
    <ActivityIndicator color="#ffffff" />
  ) : (
    <>
      {icon}
      <Text numberOfLines={1} style={[styles.label, {color: active ? '#ffffff' : colors.text}]}>
        {label}
      </Text>
    </>
  )

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={label}
      accessibilityState={{selected: isChoice ? active : undefined, disabled: disabled || loading}}
      style={({pressed}) => [
        {borderRadius: radius},
        !isChoice && styles.action,
        style,
        pressed && styles.pressed,
        disabled && !loading && styles.disabled,
      ]}>
      {active ? (
        <LinearGradient colors={GRADIENT_COLORS} start={GRADIENT_START} end={GRADIENT_END} style={contentStyle}>
          {inner}
        </LinearGradient>
      ) : (
        <View style={[contentStyle, {backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border}]}>
          {inner}
        </View>
      )}
    </Pressable>
  )
}

export default GradientButton