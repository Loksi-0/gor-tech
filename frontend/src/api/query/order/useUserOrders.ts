'use client'

import { useQuery } from '@tanstack/react-query'
import authStore from '@/stores/auth.store'
import { QUERY_KEYS } from '@/constants'
import { OrdersService } from '../../services'

export const useUserOrders = () => {
  const response = useQuery({
    queryKey: [QUERY_KEYS.ORDERS, QUERY_KEYS.USER],
    queryFn: OrdersService.getAllByUser,
    enabled: authStore.isAuth,
    retry: true,
    staleTime: 1000 * 60 * 10
  })

  return response
}
