import type { PropsWithChildren } from 'react'
import { Toaster } from 'sonner'

const App = ({ children }: PropsWithChildren) => {
  return (
    <>
      <Toaster />
      {children}
    </>
  )
}

export default App
