'use client'

import Form from './Form/Form'
import Code from './Code/Code'
import { registrationStore } from '@/stores/registration.store'
import { observer } from 'mobx-react-lite'

const Screens = observer(() => {
  return (
    <>
      {registrationStore.screen === 'FORM' && <Form />}
      {registrationStore.screen === 'CODE' && <Code />}
    </>
  )
})

export default Screens
