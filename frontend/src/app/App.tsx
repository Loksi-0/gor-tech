'use client'

import { MainContext } from '@/app/contexts/MainContext'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { useEffect, type PropsWithChildren } from 'react'
import { Toaster } from 'sonner'

const App = ({ children }: PropsWithChildren) => {
  const { authStore } = useCustomContext(MainContext)

  useEffect(() => {
    void authStore.initAuth()
  }, [])

  return (
    <>
      <Toaster />
      {children}
    </>
  )
}

export default App
