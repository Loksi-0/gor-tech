'use client'

import useMainContext, { type MainContextValue } from './useMainContext'
import { createContext, type PropsWithChildren } from 'react'

export const MainContext = createContext<MainContextValue | null>(null)

export const MainProvider = (props: PropsWithChildren) => {
  const { children } = props

  const context = useMainContext()

  return <MainContext.Provider value={context}>{children}</MainContext.Provider>
}
