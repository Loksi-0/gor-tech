'use client'

import { TariffsService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import type validation from '@/types/apiData'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useUpdateTariff = (id: string) => {
  const invalidateQueries = useInvalidateQueries(QUERY_KEYS.TARIFFS)

  const response = useMutation({
    mutationFn: (data: validation.TariffSchema.Update['updates']) => {
      return TariffsService.update({
        tariffId: id,
        updates: data
      })
    },
    onSuccess: async () => {
      await invalidateQueries()
    },
    onError: async (e) => {
      await invalidateQueries()
      toast.error(e.message)
    }
  })

  return response
}
