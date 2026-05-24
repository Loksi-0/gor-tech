'use client'

import { TariffsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'
import type { LatLng } from 'leaflet'

export const useTariffByLocation = (position: LatLng) => {
  const response = useQuery({
    queryKey: QUERY_KEYS.TARIFF(position),
    queryFn: () => TariffsService.getByLocation(position),
    retry: false
  })

  return response
}
