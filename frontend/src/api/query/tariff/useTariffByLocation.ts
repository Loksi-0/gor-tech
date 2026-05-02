'use client'

import { TariffsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { orderStore } from '@/stores/order.store'
import { useQuery } from '@tanstack/react-query'
import type { LatLng } from 'leaflet'

export const useTariffByLocation = (position: LatLng) => {
  const response = useQuery({
    queryKey: [QUERY_KEYS.TARIFFS, position],
    queryFn: () => TariffsService.getByLocation(position),
    retry: false
  })

  return response
}
