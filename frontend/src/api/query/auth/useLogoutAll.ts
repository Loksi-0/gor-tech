import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AuthService } from '../../services'
import authStore from '@/stores/auth.store'
import { removeAccessToken } from '@/api/accessToken'

export const useLogoutAll = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: AuthService.logoutAll,
    onSuccess: () => {
      authStore.setAuth(false)
      removeAccessToken()
      queryClient.clear()
    }
  })

  return response
}
