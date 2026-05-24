'use client'

import { ProductsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useCreateProduct = () => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.PRODUCTS)

  const response = useMutation({
    mutationFn: ProductsService.create,
    onSuccess: async () => {
      await invalidateQueries()
      toast.success('Техника добавлена')
    },
    onError: async (e) => {
      await invalidateQueries()
      toast.error(e.message)
    }
  })

  return response
}
