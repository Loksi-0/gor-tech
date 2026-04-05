'use client'

import useRegistrationContext, {
  type RegistrationContextValue
} from './useRegistrationContext'
import { createContext, type PropsWithChildren } from 'react'

export const RegistrationContext =
  createContext<RegistrationContextValue | null>(null)

export const RegistrationProvider = (props: PropsWithChildren) => {
  const { children } = props

  const context = useRegistrationContext()

  return (
    <RegistrationContext.Provider value={context}>
      {children}
    </RegistrationContext.Provider>
  )
}
