'use client'

import { CmsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { generateImageFormData } from '@/shared/functions/generateImageFormData'
import { refreshIFrame } from '@/shared/functions/refreshIFrame'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import type { Cms } from '@/types/entities'
import { useMutation } from '@tanstack/react-query'
import type { Dispatch, SetStateAction } from 'react'
import { toast } from 'sonner'

export const useUpdateCms = (
  setData?: Dispatch<SetStateAction<Cms | null>>
) => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.CMS)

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
        data
      })

      return CmsService.update(formData)
    },
    onSuccess: async (data) => {
      await invalidateQueries()
      refreshIFrame('cms-iframe')
      refreshIFrame('cms-cities-iframe')
      setData?.(data)
    },
    onError: async (e) => {
      await invalidateQueries()
      refreshIFrame('cms-iframe')
      refreshIFrame('cms-cities-iframe')
      toast.error(e.message)
    }
  })

  return response
}
