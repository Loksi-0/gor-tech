'use client'

import { UsersService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useInvalidateQueries } from '@/shared/hooks/useInvalidateQueries'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useUpdateUserRole = (id: string) => {
  const invalidateUsers = useInvalidateQueries(QUERY_KEYS.USERS)
  const invalidateManagers = useInvalidateQueries(QUERY_KEYS.MANAGERS)

  const response = useMutation({
    mutationFn: (role: 'user' | 'manager') =>
      UsersService.updateRole({ userId: id, newRole: role }),
    onSuccess: async (data) => {
      await invalidateUsers()
      await invalidateManagers()
      toast.success(
        data.role === 'user'
          ? 'Менеджер снят с должности'
          : 'Пользователь назначен менеджером. Теперь его можно найти во вкладке "менеджеры"'
      )
    },
    onError: async (e) => {
      await invalidateUsers()
      await invalidateManagers()
      toast.error(e.message)
    }
  })

  return response
}
