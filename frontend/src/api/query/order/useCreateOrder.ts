'use client'

import { OrdersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation } from '@tanstack/react-query'

export const useCreateOrder = () => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.ORDERS)

  const response = useMutation({
    mutationFn: OrdersService.create,
    onSuccess: async () => {
      await invalidateQueries()
    }
  })

  return response
}
