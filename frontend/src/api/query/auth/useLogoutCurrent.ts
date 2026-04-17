import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AuthService } from '../../services'
import { removeAccessToken } from '../../accessToken'
import authStore from '@/stores/auth.store'

export const useLogoutCurrent = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: AuthService.logoutOne,
    onSuccess: () => {
      removeAccessToken()
      authStore.setAuth(false)
      queryClient.clear()
    }
  })

  return response
}
