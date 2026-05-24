'use client'

import { UsersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation } from '@tanstack/react-query'

export const useUpdateUser = () => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.ME)

  const response = useMutation({
    mutationFn: UsersService.update,
    onSuccess: async () => {
      await invalidateQueries()
    }
  })

  return response
}
