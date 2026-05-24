'use client'

import { QUERY_KEYS } from '@/constants'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { OrdersService } from '../../services'
import type { PopulatedOrder } from '@/types/entities'

export const useOrder = (orderId: string) => {
  const queryClient = useQueryClient()

  const response = useQuery({
    queryKey: QUERY_KEYS.ORDER(orderId),
    queryFn: () => OrdersService.getOne(orderId),

    initialData: () => {
      const orders = queryClient.getQueryData<PopulatedOrder[]>(
        QUERY_KEYS.ORDERS
      )
      const activeOrders = queryClient.getQueryData<PopulatedOrder[]>(
        QUERY_KEYS.ACTIVE_ORDERS
      )
      return orders
        ? orders.find((o) => o.id === orderId)
        : activeOrders?.find((o) => o.id === orderId)
    },

    initialDataUpdatedAt: 0
  })

  return response
}
