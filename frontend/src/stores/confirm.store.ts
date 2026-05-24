import { makeAutoObservable } from 'mobx'
import { closeModal, openModal } from '@/shared/functions/manageModal'

type Options = { title: string; buttonText: string; subtitle?: string }

class ConfirmStore {
  isOpen = false
  options: Options | null = null
  // eslint-disable-next-line no-unused-vars
  private resolve: (value: boolean) => void = () => {}

  constructor() {
    makeAutoObservable(this)
  }

  ask = (options: Options) => {
    this.isOpen = true
    this.options = options
    openModal()

    return new Promise<boolean>((res) => {
      this.resolve = res
    })
  }

  confirm = () => {
    this.isOpen = false
    closeModal()
    this.resolve(true)
  }

  cancel = () => {
    this.isOpen = false
    closeModal()
    this.resolve(false)
  }
}

export const confirmStore = new ConfirmStore()
