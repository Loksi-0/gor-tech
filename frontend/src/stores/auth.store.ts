'use client'

import { removeAccessToken } from '@/api/accessToken'
import { refreshToken } from '@/api/refreshToken'
import isClient from '@/shared/functions/isClient'
import { makeAutoObservable } from 'mobx'

class AuthStore {
  isAuth = false

  constructor() {
    makeAutoObservable(this)
  }

  setAuth = (value: boolean) => {
    this.isAuth = value
  }

  initAuth = async () => {
    if (!isClient) {
      return
    }

    try {
      await refreshToken()
      this.setAuth(true)
    } catch {
      removeAccessToken()
      this.setAuth(false)
    }
  }
}

const authStore = new AuthStore()

export default authStore
