import type { AuthSchema } from '@/validation'
import { makeAutoObservable } from 'mobx'

class CodeLoginStore {
  screen: 'FORM' | 'CODE' = 'FORM'
  tempData: AuthSchema.CodeLoginForm | null = null

  constructor() {
    makeAutoObservable(this)
  }

  setScreen = (screen: 'FORM' | 'CODE') => {
    this.screen = screen
  }

  setTempData = (data: AuthSchema.CodeLoginForm) => {
    this.tempData = data
  }

  getTempData = () => {
    return this.tempData
  }

  clearTempData = () => {
    this.tempData = null
  }
}

export const codeLoginStore = new CodeLoginStore()
