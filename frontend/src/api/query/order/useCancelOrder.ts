'use client'

import { OrdersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import type { PopulatedOrder } from '@/types/entities'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

const useCancelOrder = (orderId: string, successMessage: string) => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: () => OrdersService.cancel({ orderId }),

    onSuccess: (updatedOrder) => {
      queryClient.setQueryData(
        [QUERY_KEYS.ORDERS, updatedOrder.id],
        updatedOrder
      )

      queryClient.setQueryData(
        [QUERY_KEYS.ORDERS],
        (oldOrders: PopulatedOrder[] | undefined) => {
          return oldOrders?.map((o) => {
            return o.id === updatedOrder.id ? updatedOrder : o
          })
        }
      )

      toast.success(successMessage)
    },

    onError: (e) => {
      toast.error(e.message)
    }
  })

  return response
}

export default useCancelOrder
