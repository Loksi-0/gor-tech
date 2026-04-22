'use client'

import Form from './Form/Form'
import Code from './Code/Code'
import { observer } from 'mobx-react-lite'
import { codeLoginStore } from '@/stores/codeLogin.store'

const Screens = observer(() => {
  return (
    <>
      {codeLoginStore.screen === 'FORM' && <Form />}
      {codeLoginStore.screen === 'CODE' && <Code />}
    </>
  )
})

export default Screens
