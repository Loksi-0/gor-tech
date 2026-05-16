'use client'

import { UsersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export const useUpdateUser = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: UsersService.update,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.USER] })
    }
  })

  return response
}
