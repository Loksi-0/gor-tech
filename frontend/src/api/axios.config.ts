import { getAccessToken, removeAccessToken } from '@/api/accessToken'
import { refreshToken } from '@/api/refreshToken'
import {
  defineApiMessage,
  defineAxiosMessage
} from '@/shared/functions/defineMessage'
import isClient from '@/shared/functions/isClient'
import type { ApiError } from '@/types/apiError'
import axios, { AxiosError } from 'axios'

const api = axios.create({
  baseURL: isClient
    ? `${String(process.env.NEXT_PUBLIC_API_DOMAIN)}/api`
    : `${String(process.env.SERVER_API_DOMAIN)}/api`,
  timeout: 15000,
  withCredentials: true
})

const createError = (error: AxiosError) => {
  const data = error.response?.data as ApiError | undefined

  if (error.isAxiosError && error.code && !data?.code) {
    error.message = defineAxiosMessage(error.code)
  } else if (data?.code) {
    error.message = defineApiMessage(data.code)
  }

  return error
}

api.interceptors.request.use((config) => {
  const token = getAccessToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response.data,
  async (error: AxiosError) => {
    const originalRequest = error.config

    if (!originalRequest) {
      throw error
    }

    if (originalRequest.url && originalRequest.url.includes('/refresh')) {
      removeAccessToken()
      throw createError(error)
    }

    if (error.response?.status === 401 && isClient) {
      try {
        const newAccessToken = await refreshToken()

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        return await api.request(originalRequest)
      } catch {
        removeAccessToken()
        throw createError(error)
      }
    }

    throw createError(error)
  }
)

export default api
