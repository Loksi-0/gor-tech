'use client'

import { OrdersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export const useCreateOrder = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: OrdersService.create,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ORDERS] })
    }
  })

  return response
}
