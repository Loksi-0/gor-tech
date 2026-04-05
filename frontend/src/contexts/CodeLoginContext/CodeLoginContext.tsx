'use client'

import useCodeLogin, { type CodeLoginContextValue } from './useCodeLogin'
import { createContext, type PropsWithChildren } from 'react'

export const CodeLoginContext =
  createContext<CodeLoginContextValue | null>(null)

export const CodeLoginProvider = (props: PropsWithChildren) => {
  const { children } = props

  const context = useCodeLogin()

  return (
    <CodeLoginContext.Provider value={context}>
      {children}
    </CodeLoginContext.Provider>
  )
}
