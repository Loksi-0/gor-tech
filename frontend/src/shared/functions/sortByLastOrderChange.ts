import type { PopulatedOrder } from '@/types/entities'

export const sortByLastOrderChange = (array: PopulatedOrder[]) => {
  return array.sort((o1, o2) => {
    const lastChange1 = o1.statusHistory[o1.statusHistory.length - 1].setAt
    const lastChange2 = o2.statusHistory[o2.statusHistory.length - 1].setAt

    return lastChange1 < lastChange2 ? 1 : -1
  })
}
