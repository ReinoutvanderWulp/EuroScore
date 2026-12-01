import {FunctionComponent} from 'react'
import {Pressable, StyleProp, StyleSheet, Text, ViewStyle} from 'react-native'
import {LinearGradient} from 'expo-linear-gradient'
import {useThemeColors} from '@/hooks/useThemeColors'

interface GradientChipProps {
  label: string
  selected: boolean
  onPress: () => void
  style?: StyleProp<ViewStyle>
}

const styles = StyleSheet.create({
  chip: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.85,
    transform: [{scale: 0.97}],
  },
  label: {
    fontSize: 17,
    fontWeight: 'bold',
  },
})

// Keuzevakje: geselecteerd met dezelfde gradient als de andere knoppen, anders neutraal
const GradientChip: FunctionComponent<GradientChipProps> = ({label, selected, onPress, style}) => {
  const colors = useThemeColors()

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{selected}}
      style={({pressed}) => [
        styles.chip,
        {
          borderWidth: selected ? 0 : 1,
          borderColor: colors.border,
          backgroundColor: selected ? 'transparent' : colors.surface,
        },
        style,
        pressed && styles.pressed,
      ]}>
      {selected && (
        <LinearGradient
          colors={['#ff0000', '#008000']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={StyleSheet.absoluteFill}
        />
      )}
      <Text style={[styles.label, {color: selected ? '#ffffff' : colors.text}]}>{label}</Text>
    </Pressable>
  )
}

export default GradientChip