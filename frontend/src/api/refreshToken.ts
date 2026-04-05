import { setAccessToken } from '@/api/accessToken'
import fingerprintOptions from '@/api/fingerprintOptions'
import generateFingerprint from '@/api/generateFingerprint'
import { API } from '@/constants'
import isClient from '@/shared/functions/isClient'
import axios from 'axios'

type RefreshResponse = {
  accessToken: string
  refreshToken: string
}

const refreshApi = axios.create({
  baseURL: API.URL,
  timeout: 10000,
  withCredentials: true
})

export const refreshToken = async () => {
  if (isClient) {
    const fingerprint = await generateFingerprint()

    const tokens = await refreshApi.post<RefreshResponse>(
      '/auth/refresh',
      {},
      fingerprintOptions(fingerprint.thumbmark)
    )
    const accessToken = tokens.data.accessToken
    setAccessToken(accessToken)

    return accessToken
  }

  throw new Error('Refresh может вызываться только на клиенте')
}
