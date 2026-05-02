import { makeAutoObservable } from 'mobx'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import type { ComponentProps, MouseEventHandler } from 'react'
import type Button from '@/components/Button'

type Options = {
  title: string
  subtitle?: string
  options: {
    text: string
    onClick: MouseEventHandler<HTMLButtonElement>,
    color: ComponentProps<typeof Button>['color']
  }[]
}

class ChoiceStore {
  isOpen = false
  options: Options | null = null

  constructor() {
    makeAutoObservable(this)
  }

  ask = (options: Options) => {
    this.isOpen = true
    this.options = options
    openModal()
  }

  confirm = () => {
    this.isOpen = false
    closeModal()
  }

  cancel = () => {
    this.isOpen = false
    closeModal()
  }
}

export const choiceStore = new ChoiceStore()
