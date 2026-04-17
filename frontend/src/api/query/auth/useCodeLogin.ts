'use client'

import { useMutation } from '@tanstack/react-query'
import { AuthService } from '../../services'
import type validation from '@/types/apiData'
import { useQueryClient } from '@tanstack/react-query'
import generateFingerprint from '../../generateFingerprint'
import { setAccessToken } from '../../accessToken'
import authStore from '@/stores/auth.store'
import { QUERY_KEYS } from '@/constants'

export const useCodeLogin = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: async (data: validation.AuthSchema.CodeLogin) => {
      const fingerprint = await generateFingerprint()
      return AuthService.codeLogin(data, fingerprint.thumbmark)
    },
    onSuccess: async (res) => {
      setAccessToken(res.accessToken)
      authStore.setAuth(true)
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] })
    }
  })

  return response
}
