import {FunctionComponent} from 'react'
import {StyleProp, StyleSheet, ViewStyle} from 'react-native'
import {LinearGradient} from 'expo-linear-gradient'

// De rood-groene gradient van de app. Header, tabbalk en knoppen gebruiken allemaal dit component.
export const GRADIENT_COLORS = ['#ff0000', '#008000'] as const
export const GRADIENT_START = {x: 0, y: 0}
export const GRADIENT_END = {x: 1, y: 0}

interface GradientProps {
  // Welke hoeken afgerond zijn: onder (header), boven (tabbalk), alle (knop) of geen
  corners?: 'top' | 'bottom' | 'all' | 'none'
  radius?: number
  style?: StyleProp<ViewStyle>
}

const Gradient: FunctionComponent<GradientProps> = ({corners = 'none', radius = 20, style}) => {
  const top = corners === 'top' || corners === 'all' ? radius : 0
  const bottom = corners === 'bottom' || corners === 'all' ? radius : 0

  return (
    <LinearGradient
      colors={GRADIENT_COLORS}
      start={GRADIENT_START}
      end={GRADIENT_END}
      style={[
        StyleSheet.absoluteFill,
        {
          borderTopLeftRadius: top,
          borderTopRightRadius: top,
          borderBottomLeftRadius: bottom,
          borderBottomRightRadius: bottom,
          overflow: 'hidden',
        },
        style,
      ]}
    />
  )
}

export default Gradient