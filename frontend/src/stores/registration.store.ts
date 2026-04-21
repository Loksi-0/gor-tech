import type { AuthSchema } from '@/validation'
import { makeAutoObservable } from 'mobx'

class RegistrationStore {
  screen: 'FORM' | 'CODE' = 'FORM'
  tempData: AuthSchema.Registration | null = null

  constructor() {
    makeAutoObservable(this)
  }

  setScreen = (screen: 'FORM' | 'CODE') => {
    this.screen = screen
  }

  setTempData = (data: AuthSchema.Registration) => {
    this.tempData = data
  }

  getTempData = () => {
    return this.tempData
  }

  clearTempData = () => {
    this.tempData = null
  }
}

export const registrationStore = new RegistrationStore()
