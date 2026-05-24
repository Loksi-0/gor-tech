'use client'

import { CategoriesService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import type { Category } from '@/types/entities'
import { useQuery } from '@tanstack/react-query'

export const useCategory = (id: string, initialData?: Category) => {
  const response = useQuery({
    queryFn: () => CategoriesService.getOne(id),
    queryKey: QUERY_KEYS.CATEGORY(id),
    initialData
  })

  return response
}
