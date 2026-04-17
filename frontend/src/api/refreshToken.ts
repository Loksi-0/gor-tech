import { setAccessToken } from '@/api/accessToken'
import fingerprintOptions from '@/api/fingerprintOptions'
import generateFingerprint from '@/api/generateFingerprint'
import isClient from '@/shared/functions/isClient'
import api from './axios.config'

type RefreshResponse = {
  accessToken: string
  refreshToken: string
}

export const refreshToken = async () => {
  if (isClient) {
    const fingerprint = await generateFingerprint()

    const tokens = await api.post<RefreshResponse>(
      '/auth/refresh',
      {},
      fingerprintOptions(fingerprint.thumbmark)
    )
    const accessToken = tokens.accessToken
    setAccessToken(accessToken)

    return accessToken
  }

  throw new Error('Refresh может вызываться только на клиенте')
}
