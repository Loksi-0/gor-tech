'use client'

import { AuthService } from '@/api/services'
import { useMutation } from '@tanstack/react-query'

export const useChangePassword = () => {
  const response = useMutation({
    mutationFn: AuthService.resetPassword
  })

  return response
}
