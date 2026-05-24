'use client'

import { CategoriesService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { generateImageFormData } from '@/shared/functions/generateImageFormData'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import type { Category } from '@/types/entities'
import { useMutation } from '@tanstack/react-query'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

export const useUpdateCategory = (
  id: string,
  setData?: Dispatch<SetStateAction<Category | null>>
) => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.CATEGORIES)

  const response = useMutation({
    mutationFn: ({
      image,
      imageName,
      name
    }: {
      image?: File
      imageName?: string
      name?: string
    }) => {
      const formData = generateImageFormData({
        image,
        imageName,
        data: { categoryId: id, name }
      })

      return CategoriesService.update(formData)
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
