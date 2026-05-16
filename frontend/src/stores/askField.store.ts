import { closeModal, openModal } from '@/shared/functions/manageModal'
import { makeAutoObservable } from 'mobx'
import type z from 'zod'

type Options = {
  title: string
  label: string
  placeholder: string
  buttonText: string
  schema: z.ZodString
}

class AskFieldStore {
  isOpen = false
  options: Options | null = null
  private resolve: (value: string) => void = () => {}
  private reject = () => {}

  constructor() {
    makeAutoObservable(this)
  }

  askField = (options: Options) => {
    this.isOpen = true
    this.options = options
    openModal()

    return new Promise<string>((res, rej) => {
      this.resolve = res
      this.reject = rej
    })
  }

  submit = (value: string) => {
    this.isOpen = false
    closeModal()

    this.resolve(value)
  }

  close = () => {
    this.isOpen = false
    closeModal()

    this.reject()
  }
}

export const askFieldStore = new AskFieldStore()
