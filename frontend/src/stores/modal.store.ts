import type { PlainOrder } from '@/types/entities'
import { makeAutoObservable } from 'mobx'

class ModalStore {
  orderStatus: PlainOrder['status'] | null = null

  constructor() {
    makeAutoObservable(this)
  }

  setOrderStatus = (status: PlainOrder['status']) => {
    this.orderStatus = status
  }

  getOrderStatus = () => {
    return this.orderStatus
  }
}

export const modalStore = new ModalStore()
