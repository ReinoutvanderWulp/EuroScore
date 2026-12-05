import {type FunctionComponent} from 'react'
import {ScrollView, StyleSheet, View} from 'react-native'
import {StatusBar} from 'expo-status-bar'
import FullWidthImage from '@/components/FullWidthImage'
import ShowTimer from '@/components/ShowTimer'
import {grandFinal} from '@/utils/dates'
import StyledTitle from '@/components/StyledTitle'
import {logo, logoBurgas} from '@/utils/images'
import { SCREEN_PADDING } from '@/utils/layout'
import InstagramFeed from '@/components/InstagramFeed'

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: 24,
  },
})

const Index: FunctionComponent = () => {
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View>
        <ShowTimer title="🏆 Countdown to the Eurovision Grand Final on Saturday the 15th of may 2027:" eventDate={grandFinal} showDuration={5} />
      </View>
      <StyledTitle>Welcome to EuroScore, your ultimate Eurovision companion! #UnitedByMusic 🎤</StyledTitle>
      <View>
        <FullWidthImage source={logo} />
        <StyledTitle>
          Join us in 2027 on the 11th, 13th and 15th of may! ✨ Live from Burgas in our host country Bulgaria! 🇧🇬
        </StyledTitle>
        <FullWidthImage source={logoBurgas} />
      </View>
      <View>
        <InstagramFeed/>
      </View>
      <StatusBar style="auto" />
    </ScrollView>
  )
}

export default Index