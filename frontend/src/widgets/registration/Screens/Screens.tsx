'use client'

import { RegistrationContext } from '@/contexts/RegistrationContext/RegistrationContext'
import useCustomContext from '@/shared/hooks/useCustomContext'
import Form from './Form/Form'
import Code from './Code/Code'

const Screens = () => {
  const { screen } = useCustomContext(RegistrationContext)

  return (
    <>
      {screen === 'FORM' && <Form />}
      {screen === 'CODE' && <Code />}
    </>
  )
}

export default Screens
