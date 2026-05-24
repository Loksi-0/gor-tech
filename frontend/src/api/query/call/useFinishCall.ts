'use client'

import { CallsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useFinishCall = () => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.ACTIVE_CALLS)

  const response = useMutation({
    mutationFn: (id: string) => CallsService.setIsDone({ id, isDone: true }),
    onSuccess: async () => {
      await invalidateQueries()
      toast.success('Звонок помечен как завершенный')
    },
    onError: async (e) => {
      await invalidateQueries()
      toast.error(e.message)
    }
  })

  return response
}
