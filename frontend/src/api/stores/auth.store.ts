'use client'

import { removeAccessToken, setAccessToken } from '@/api/accessToken'
import generateFingerprint from '@/api/generateFingerprint'
import { refreshToken } from '@/api/refreshToken'
import { AuthService } from '@/api/services'
import type validation from '@/types/apiData'
import type { User } from '@/types/entities'
import { makeAutoObservable } from 'mobx'

class AuthStore {
  user: User | null = null
  isAuth = false
  isLoading = false

  constructor() {
    makeAutoObservable(this)
  }

  setUser = (value: typeof this.user) => {
    this.user = value
  }
  setAuth = (value: boolean) => {
    this.isAuth = value
  }
  setLoading = (value: boolean) => {
    this.isLoading = value
  }

  initAuth = async () => {
    this.setLoading(true)

    try {
      await refreshToken()

      const response = await AuthService.me()

      this.setUser(response.data)
      this.setAuth(true)

      return response
    } catch (e) {
      console.log(e)
      this.setUser(null)
      this.setAuth(false)
    } finally {
      this.setLoading(false)
    }
  }

  registration = async (data: validation.AuthSchema.Registration) => {
    const fingerprint = await generateFingerprint()
    const response = await AuthService.registration(data, fingerprint.thumbmark)

    setAccessToken(response.data.accessToken)
    this.setAuth(true)
    this.setUser(response.data.user)

    return response
  }

  login = async (data: validation.AuthSchema.Login) => {
    const fingerprint = await generateFingerprint()
    const response = await AuthService.login(data, fingerprint.thumbmark)

    setAccessToken(response.data.accessToken)
    this.setAuth(true)
    this.setUser(response.data.user)

    return response
  }

  codeLogin = async (data: validation.AuthSchema.CodeLogin) => {
    const fingerprint = await generateFingerprint()
    const response = await AuthService.codeLogin(data, fingerprint.thumbmark)

    setAccessToken(response.data.accessToken)
    this.setAuth(true)
    this.setUser(response.data.user)

    return response
  }

  logoutAll = async () => {
    this.setLoading(true)

    try {
      await AuthService.logoutAll()

      removeAccessToken()
      this.setUser(null)
      this.setAuth(false)
    } finally {
      this.setLoading(false)
    }
  }

  logoutOne = async () => {
    this.setLoading(true)

    try {
      await AuthService.logoutOne()

      removeAccessToken()
      this.setUser(null)
      this.setAuth(false)
    } finally {
      this.setLoading(false)
    }
  }
}

export default AuthStore
