'use client'

import { OrdersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import type { PlainOrder } from '@/types/entities'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useChangeStatusOrder = (orderId: string, active?: boolean) => {
  const invalidateQueries = useInvalidateQueries(
    active ? QUERY_KEYS.ACTIVE_ORDERS : QUERY_KEYS.ORDERS
  )

  const response = useMutation({
    mutationFn: (status: PlainOrder['status']) =>
      OrdersService.changeStatus({ orderId, status }),
    onSuccess: async () => {
      await invalidateQueries()
      toast.success('Статус успешно сменен')
    },
    onError: async (e) => {
      await invalidateQueries()
      toast.error(e.message)
    }
  })

  return response
}
