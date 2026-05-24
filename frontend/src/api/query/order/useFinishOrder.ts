'use client'

import { OrdersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useFinishOrder = (orderId: string, active?: boolean) => {
  const invalidateQueries = useInvalidateQueries(
    active ? QUERY_KEYS.ACTIVE_ORDERS : QUERY_KEYS.ORDERS
  )

  const response = useMutation({
    mutationFn: () => OrdersService.finish({ orderId }),
    onSuccess: async () => {
      await invalidateQueries()
      toast.success('Заявка завершена')
    },
    onError: async (e) => {
      await invalidateQueries()
      toast.success(e.message)
    }
  })

  return response
}
