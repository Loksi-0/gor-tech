import { setAccessToken } from '@/api/accessToken'
import axios from 'axios'

type RefreshResponse = {
  accessToken: string
  refreshToken: string
}

const refreshApi = axios.create({
  baseURL: process.env.API_URL,
  timeout: 10000,
  withCredentials: true
})

export const refreshToken = async () => {
  const tokens = await refreshApi.post<RefreshResponse>('/refresh')
  const accessToken = tokens.data.accessToken

  setAccessToken(accessToken)

  return accessToken
}
