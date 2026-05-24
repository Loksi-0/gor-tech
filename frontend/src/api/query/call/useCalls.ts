'use client'

import { CallsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import authStore from '@/stores/auth.store'
import { useQuery } from '@tanstack/react-query'

export const useCalls = () => {
  const response = useQuery({
    queryKey: QUERY_KEYS.CALLS,
    queryFn: CallsService.getAll,
    enabled: authStore.isAuth,
    retry: true,
    staleTime: 1000 * 60
  })

  return response
}
