'use client'

import { useMutation } from '@tanstack/react-query'
import { AuthService } from '../../services'
import type validation from '@/types/apiData'
import generateFingerprint from '../../generateFingerprint'
import authStore from '@/stores/auth.store'
import { QUERY_KEYS } from '@/constants'
import { setAccessToken } from '@/api/accessToken'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'

export const useCodeLogin = () => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.ME)

  const response = useMutation({
    mutationFn: async (data: validation.AuthSchema.CodeLogin) => {
      const fingerprint = await generateFingerprint()
      return AuthService.codeLogin(data, fingerprint.thumbmark)
    },
    onSuccess: async (data) => {
      authStore.setAuth(true)
      setAccessToken(data.accessToken)
      await invalidateQueries()
    }
  })

  return response
}
