'use client'

import { CategoriesService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useRemoveCategory = () => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.CATEGORIES)

  const response = useMutation({
    mutationFn: CategoriesService.remove,
    onSuccess: async () => {
      await invalidateQueries()
      toast.success('Категория удалена')
    },
    onError: async (e) => {
      await invalidateQueries()
      toast.error(e.message)
    }
  })

  return response
}
