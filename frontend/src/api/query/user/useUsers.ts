'use client'

import { UsersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

export const useUsers = () => {
  const response = useQuery({
    queryFn: UsersService.getUsers,
    queryKey: QUERY_KEYS.USERS,
    staleTime: 1000 * 60
  })

  return response
}
