import {Alert} from 'react-native'

// Eén soort melding in de hele app: een systeemmelding met een OK-knop.
export const notify = (title: string, message: string) => {
  Alert.alert(title, message, [{text: 'OK'}])
}