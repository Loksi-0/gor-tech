import { closeModal, openModal } from '@/shared/functions/manageModal'
import { makeAutoObservable } from 'mobx'

class EditTariffStore {
  isModalOpen = false
  tariffId: string | null = null

  constructor() {
    makeAutoObservable(this)
  }

  open = (id: string) => {
    this.tariffId = id
    this.isModalOpen = true
    openModal()
  }

  close = () => {
    this.tariffId = null
    this.isModalOpen = false
    closeModal()
  }
}

export const editTariffStore = new EditTariffStore()
