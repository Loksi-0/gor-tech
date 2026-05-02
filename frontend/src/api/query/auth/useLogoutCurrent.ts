import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AuthService } from '../../services'
import authStore from '@/stores/auth.store'
import { removeAccessToken } from '@/api/accessToken'
import { PAGES } from '@/constants'

export const useLogoutCurrent = () => {
  const queryClient = useQueryClient()

  const response = useMutation({
    mutationFn: AuthService.logoutOne,
    onSuccess: () => {
      authStore.setAuth(false)
      removeAccessToken()
      queryClient.clear()
      window.location.href = PAGES.LOGIN
    }
  })

  return response
}
