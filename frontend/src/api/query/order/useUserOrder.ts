'use client'

import { QUERY_KEYS } from '@/constants'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { OrdersService } from '../../services'
import type { PopulatedOrder } from '@/types/entities'

const useUserOrder = (orderId: string) => {
  const queryClient = useQueryClient()

  const response = useQuery({
    queryKey: QUERY_KEYS.ORDER(orderId),
    queryFn: () => OrdersService.getOneByUser(orderId),

    initialData: () => {
      const orders = queryClient.getQueryData<PopulatedOrder[]>(
        QUERY_KEYS.USER_ORDERS
      )
      return orders?.find((o) => o.id === orderId)
    },

    initialDataUpdatedAt: 0
  })

  return response
}

export default useUserOrder
