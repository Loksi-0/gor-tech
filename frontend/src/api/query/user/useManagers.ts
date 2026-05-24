'use client'

import { UsersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

export const useManagers = () => {
  const response = useQuery({
    queryFn: UsersService.getManagers,
    queryKey: QUERY_KEYS.MANAGERS,
    staleTime: 1000 * 60
  })

  return response
}
