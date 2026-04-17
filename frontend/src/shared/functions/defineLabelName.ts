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

export const defineLabelName = (name: PlainOrder['status']) => {
  return labelNames[name] || 'статус не найден'
}
