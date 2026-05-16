import { CSS_VARIABLES } from '@/constants'
import type { PlainOrder } from '@/types/entities'

const labelNames: Record<PlainOrder['status'], string> = {
  new: 'новая',
  confirmed: 'подтверждена',
  'waiting-for-payment': 'ожидает оплаты',
  paid: 'оплачена',
  working: 'в работе',
  finished: 'завершена',
  canceled: 'отменена'
}

const labelColors: Record<PlainOrder['status'], string> = {
  new: CSS_VARIABLES.COLOR.gray,
  confirmed: CSS_VARIABLES.COLOR.lightBlue,
  paid: CSS_VARIABLES.COLOR.accent,
  'waiting-for-payment': CSS_VARIABLES.COLOR.indigo,
  working: CSS_VARIABLES.COLOR.blue,
  finished: CSS_VARIABLES.COLOR.green,
  canceled: CSS_VARIABLES.COLOR.red
}

export const defineLabelName = (name: PlainOrder['status']) => {
  return labelNames[name] || 'статус не найден'
}

export const defineOrderColor = (name: PlainOrder['status']) => {
  return labelColors[name] || '#000000'
}
