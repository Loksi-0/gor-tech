'use client'

import { TariffsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

export const useTariffs = () => {
  const response = useQuery({
    queryKey: [QUERY_KEYS.TARIFFS],
    queryFn: TariffsService.get
  })

  return response
}
