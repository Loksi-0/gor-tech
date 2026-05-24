'use client'

import { ProductsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { generateImageFormData } from '@/shared/functions/generateImageFormData'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import type { Product } from '@/types/entities'
import { useMutation } from '@tanstack/react-query'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

export const useUpdateProduct = (
  id: string,
  setData?: Dispatch<SetStateAction<Product | null>>
) => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.PRODUCTS)

  const response = useMutation({
    mutationFn: ({
      image,
      imageName,
      data
    }: {
      image?: File
      imageName?: string
      data?: object
    }) => {
      const formData = generateImageFormData({
        image,
        imageName,
        data: { productId: id, updates: data }
      })

      return ProductsService.update(formData)
    },
    onSuccess: async (data) => {
      await invalidateQueries()
      setData?.(data)
    },
    onError: async (e) => {
      await invalidateQueries()
      toast.error(e.message)
    }
  })

  return response
}
