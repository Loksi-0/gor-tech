'use client'

import authStore from '@/stores/auth.store'
import ConfirmModal from '@/components/ConfirmModal'
import { observer } from 'mobx-react-lite'
import { useEffect, type PropsWithChildren } from 'react'
import { Toaster } from 'sonner'
import { inertStore } from '@/stores/inert.store'
import ChoiceModal from '@/components/ChoiceModal'
import AskFieldModal from '@/components/AskFieldModal/AskFieldModal'

const App = observer(({ children }: PropsWithChildren) => {
  useEffect(() => {
    void authStore.initAuth()
  }, [])

  return (
    <>
      <div
        id='root'
        inert={inertStore.isInert}
      >
        <Toaster
          position='top-center'
          richColors
          toastOptions={{
            classNames: {
              toast: 'toast',
              title: 'title',
              description: 'description'
            }
          }}
        />
        {children}
      </div>
      <div id='modal-root'>
        <ConfirmModal />
        <ChoiceModal />
        <AskFieldModal />
      </div>
    </>
  )
})

export default App
