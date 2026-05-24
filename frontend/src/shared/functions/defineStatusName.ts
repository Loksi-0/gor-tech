import { CSS_VARIABLES } from '@/constants'
import type { PlainOrder } from '@/types/entities'

const statusNames: Record<PlainOrder['status'], string> = {
  new: 'новая',
  confirmed: 'подтверждена',
  'waiting-for-payment': 'ожидает оплаты',
  paid: 'оплачена',
  working: 'в работе',
  finished: 'завершена',
  canceled: 'отменена'
}

const actionStatusNames: Record<PlainOrder['status'], string> = {
  new: 'Сменить на "новая"',
  confirmed: 'Подтвердить',
  'waiting-for-payment': 'Сменить на "ожидает оплаты"',
  paid: 'Сменить на "оплачена"',
  working: 'Сменить на "в работе"',
  finished: 'Завершить',
  canceled: 'Отменить'
}

const statusColors: Record<PlainOrder['status'], string> = {
  new: CSS_VARIABLES.COLOR.gray,
  confirmed: CSS_VARIABLES.COLOR.lightBlue,
  'waiting-for-payment': CSS_VARIABLES.COLOR.accent,
  paid: CSS_VARIABLES.COLOR.indigo,
  working: CSS_VARIABLES.COLOR.blue,
  finished: CSS_VARIABLES.COLOR.green,
  canceled: CSS_VARIABLES.COLOR.red
}

export const defineStatusName = (status: PlainOrder['status']) => {
  return statusNames[status] || 'статус не найден'
}

export const defineStatusActionName = (status: PlainOrder['status']) => {
  return actionStatusNames[status] || 'Сменить на "статус не найден"'
}

export const defineOrderColor = (status: PlainOrder['status']) => {
  return statusColors[status] || '#000000'
}
