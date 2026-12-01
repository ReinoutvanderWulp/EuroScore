import {FunctionComponent} from 'react'
import {StyleSheet, View} from 'react-native'
import {LegendList} from '@legendapp/list'
import Loading from '@/components/Loading'
import RankingItem, {RANKING_ROW_HEIGHT} from '@/components/RankingItem'
import StyledText from '@/components/StyledText'
import {useGetParticipants} from '@/data/participants'
import {POINTS_ALREADY_ASSIGNED, useGetRanking, useUpdateScore} from '@/data/ranking'
import {Points} from '@/types/Points'
import {notify} from '@/utils/notify'

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 24,
  },
})

const RankingComponent: FunctionComponent = () => {
  const {data: participants, isLoading: participantsLoading} = useGetParticipants()
  const {data: rankings, isLoading: rankingsLoading} = useGetRanking()
  const updateScore = useUpdateScore()

  if (participantsLoading || rankingsLoading) {
    return <Loading loadingText="scoreboard" />
  }

  const countryName = (countryId: string) =>
    participants?.find(p => p.id === countryId)?.country ?? 'another country'

  const handleScoreChange = (countryId: string, points: Points) => {
    if (!rankings) return

    // 0 punten mag vaker voorkomen, alle andere scores maar één keer
    const holder =
      points !== 0 ? rankings.find(r => r.points === points && r.country_id !== countryId) : undefined

    if (holder) {
      notify(
        'Points already assigned',
        `You've already given ${points} points to ${countryName(holder.country_id)}. Choose another score or change that country first.`,
      )
      return
    }

    updateScore.mutate(
      {countryId, points},
      {
        // Bij een fout zet de hook de oude waarde terug, zodat de keuze meebeweegt
        onError: error => {
          if (error.message === POINTS_ALREADY_ASSIGNED) {
            notify('Points already assigned', `You've already given ${points} points to another country.`)
          } else {
            notify('Could not save your score', 'Please check your connection and try again.')
          }
        },
      },
    )
  }

  const sortedParticipants = (participants ?? [])
    .map(p => ({
      ...p,
      points: rankings?.find(r => r.country_id === p.id)?.points ?? 0,
    }))
    .sort((a, b) => b.points - a.points)

  return (
    <View style={styles.container}>
      <LegendList
        style={styles.container}
        contentContainerStyle={styles.listContent}
        data={sortedParticipants}
        estimatedItemSize={RANKING_ROW_HEIGHT}
        renderItem={({item: participant}) => (
          <RankingItem
            participant={participant}
            onChangeScore={points => handleScoreChange(participant.id, points)}
          />
        )}
        keyExtractor={participant => `${participant.id}-${participant.points}`}
        recycleItems={true}
        ListEmptyComponent={<StyledText>no participants found to rate</StyledText>}
      />
    </View>
  )
}

export default RankingComponent