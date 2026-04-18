'use client'

import { ProductsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

export const useProducts = (searchParams?: string) => {
  const response = useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, searchParams],
    queryFn: () => ProductsService.getAll(searchParams && `?${searchParams}`)
  })

  return response
}
