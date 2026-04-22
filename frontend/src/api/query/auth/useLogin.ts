'use client'

import { useMutation } from '@tanstack/react-query'
import { AuthService } from '../../services'
import type validation from '@/types/apiData'
import { useQueryClient } from '@tanstack/react-query'
import generateFingerprint from '../../generateFingerprint'
import authStore from '@/stores/auth.store'
import { QUERY_KEYS } from '@/constants'
import { setAccessToken } from '@/api/accessToken'

export const useLogin = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: async (data: validation.AuthSchema.Login) => {
      const fingerprint = await generateFingerprint()
      return AuthService.login(data, fingerprint.thumbmark)
    },
    onSuccess: async (data) => {
      authStore.setAuth(true)
      setAccessToken(data.accessToken)
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] })
    }
  })

  return response
}
