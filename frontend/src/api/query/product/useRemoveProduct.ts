'use client'

import { ProductsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useRemoveProduct = () => {
  const ivalidateQueries = useInvalidateQueries(QUERY_KEYS.PRODUCTS)

  const response = useMutation({
    mutationFn: ProductsService.remove,
    onSuccess: async () => {
      await ivalidateQueries()
      toast.success('Техника удалена')
    },
    onError: async (e) => {
      await ivalidateQueries()
      toast.error(e.message)
    }
  })

  return response
}
