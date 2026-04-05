import { getAccessToken } from '@/api/accessToken'
import { refreshToken } from '@/api/refreshToken'
import { API } from '@/constants'
import isClient from '@/shared/functions/isClient'
import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'

const api = axios.create({
  baseURL: API.URL,
  timeout: 15000,
  withCredentials: true
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (config) => config,
  async (error: AxiosError) => {
    const originalRequest = error.config as
      | (InternalAxiosRequestConfig & {
          _isRetry: boolean
        })
      | undefined

    if (!originalRequest) {
      throw error
    }

    if (originalRequest.url && originalRequest.url.includes('/refresh')) {
      throw error
    }

    if (error.response?.status === 401 && !originalRequest._isRetry) {
      originalRequest._isRetry = true

      try {
        const newAccessToken = await refreshToken()

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        return await api.request(originalRequest)
      } catch {
        throw error
      }
    }

    // if (isClient) {
    //   console.log(originalRequest)
    // }

    throw error
  }
)

export default api
