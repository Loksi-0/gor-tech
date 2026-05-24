'use client'

import { OrdersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useConfirmOrder = (orderId: string, active?: boolean) => {
  const invalidateQueries = useInvalidateQueries(
    active ? QUERY_KEYS.ACTIVE_ORDERS : QUERY_KEYS.ORDERS
  )

  const response = useMutation({
    mutationFn: () => OrdersService.confirm({ orderId }),
    onSuccess: async () => {
      await invalidateQueries()
      toast.success('Заявка подтвержена')
    },
    onError: async (e) => {
      await invalidateQueries()
      toast.error(e.message)
    }
  })

  return response
}
