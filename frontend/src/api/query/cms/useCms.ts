'use client'

import { CmsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

export const useCms = () => {
  const response = useQuery({
    queryKey: [QUERY_KEYS.CMS],
    queryFn: CmsService.get
  })

  return response
}
