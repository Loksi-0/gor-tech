'use client'

import { DistrictsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

export const useDistricts = () => {
  const response = useQuery({
    queryKey: [QUERY_KEYS.DISTRICTS],
    queryFn: DistrictsService.get
  })

  return response
}
