'use client'

import { useQuery } from '@tanstack/react-query'
import { AuthService } from '../../services'
import authStore from '@/stores/auth.store'
import { QUERY_KEYS } from '@/constants'

export const useMe = () => {
  const response = useQuery({
    queryKey: [QUERY_KEYS.USER],
    queryFn: AuthService.me,
    enabled: authStore.isAuth,
    retry: false,
    staleTime: Infinity
  })

  return response
}
