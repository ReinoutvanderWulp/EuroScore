import {FunctionComponent} from 'react'
import {useEurovisionNotifications} from '@/hooks/useEurovisionNotifications'
import {grandFinal} from '@/utils/dates'

// Vaste lijst buiten de component, zodat de hook niet bij elke render een nieuwe lijst ziet
const EVENTS = [{title: 'The Grand Final 🏆', date: grandFinal}]

// Plant de herinneringen in. Toont zelf niets.
const NotificationScheduler: FunctionComponent = () => {
  useEurovisionNotifications(EVENTS)
  return null
}

export default NotificationScheduler