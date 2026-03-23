import { theme } from './theme.styles.js'

export const statusData = {
  new: {
    title: 'новая',
    color: theme.gray
  },
  confirmed: {
    title: 'подтверждена',
    color: theme.lightBlue
  },
  'waiting-for-payment': {
    title: 'ожидает оплаты',
    color: theme.accent
  },
  paid: {
    title: 'оплачена',
    color: theme.indigo
  },
  working: {
    title: 'в работе',
    color: theme.blue
  },
  finished: {
    title: 'завершена',
    color: theme.green
  },
  canceled: {
    title: 'отменена',
    color: theme.red
  }
}
