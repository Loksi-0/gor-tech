'use client'

import AuthStore from '@/api/stores/auth.store'

const useMainContext = () => {
  const authStore = new AuthStore()

  return {
    authStore
  }
}

export type MainContextValue = ReturnType<typeof useMainContext>

export default useMainContext
