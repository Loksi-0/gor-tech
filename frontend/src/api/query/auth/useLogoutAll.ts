import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AuthService } from '../../services'
import { removeAccessToken } from '../../accessToken'
import authStore from '@/stores/auth.store'

export const useLogoutAll = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: AuthService.logoutAll,
    onSuccess: () => {
      removeAccessToken()
      authStore.setAuth(false)
      queryClient.clear()
    }
  })

  return response
}
