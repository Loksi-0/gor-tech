'use client'

import { useQuery } from '@tanstack/react-query'
import { QUERY_KEYS } from '@/constants'
import { OrdersService } from '../../services'
import authStore from '@/stores/auth.store'

export const useActiveOrders = () => {
  const response = useQuery({
    queryKey: QUERY_KEYS.ACTIVE_ORDERS,
    queryFn: OrdersService.getActive,
    enabled: authStore.isAuth,
    retry: true,
    staleTime: 1000 * 60
  })

  return response
}
