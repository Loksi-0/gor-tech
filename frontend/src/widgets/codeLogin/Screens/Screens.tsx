'use client'

import useCustomContext from '@/shared/hooks/useCustomContext'
import Form from './Form/Form'
import Code from './Code/Code'
import { CodeLoginContext } from '@/contexts/CodeLoginContext/CodeLoginContext'

const Screens = () => {
  const { screen } = useCustomContext(CodeLoginContext)

  return (
    <>
      {screen === 'FORM' && <Form />}
      {screen === 'CODE' && <Code />}
    </>
  )
}

export default Screens
