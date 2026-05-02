'use client'

import { useMutation } from '@tanstack/react-query'
import { AuthService } from '../../services'
import type validation from '@/types/apiData'
import { useQueryClient } from '@tanstack/react-query'
import generateFingerprint from '../../generateFingerprint'
import authStore from '@/stores/auth.store'
import { QUERY_KEYS } from '@/constants'
import { setAccessToken } from '@/api/accessToken'

export const useRegistration = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: async (data: validation.AuthSchema.Registration) => {
      const fingerprint = await generateFingerprint()
      return AuthService.registration(data, fingerprint.thumbmark)
    },
    onSuccess: async (data) => {
      authStore.setAuth(true)
      setAccessToken(data.accessToken)
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] })
    }
  })

  return response
}
