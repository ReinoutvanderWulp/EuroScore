import {StyleSheet, View} from 'react-native'
import {FunctionComponent, Suspense, useEffect} from 'react'
import ParticipantComponent from '@/components/ParticipantComponent'
import Loading from '@/components/Loading'
import StyledTitle from '@/components/StyledTitle'
import {SCREEN_PADDING} from '@/utils/layout'
import {notify} from '@/utils/notify'

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SCREEN_PADDING,
  },
})

const Index: FunctionComponent = () => {
  useEffect(() => {
    notify(
      'Notice about participants',
      'The countries in this list are from 2026. As soon as each country has announced both the artist and song, the list will be updated to 2027.',
    )
  }, [])

  return (
    <View style={styles.container}>
      <StyledTitle>Discover this year's participating countries!</StyledTitle>
      <Suspense fallback={<Loading loadingText="participants" />}>
        <ParticipantComponent />
      </Suspense>
    </View>
  )
}

export default Index