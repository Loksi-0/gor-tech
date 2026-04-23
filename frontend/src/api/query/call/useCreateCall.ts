'use client'

import { CallsService } from '@/api/services'
import { useMutation } from '@tanstack/react-query'

export const useCreateCall = () => {
  const response = useMutation({
    mutationFn: CallsService.create
  })

  return response
}
