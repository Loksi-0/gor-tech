import { STATUS_FLOW } from '@/constants'
import type { PlainOrder } from '@/types/entities'

export const getNextStatus = (currentStatus: PlainOrder['status']) => {
  return STATUS_FLOW[currentStatus]
}
