import { RegistrationProvider } from '@/contexts/RegistrationContext/RegistrationContext'
import Screens from '@/widgets/registration/Screens'

const Registration = () => {
  return (
    <RegistrationProvider>
      <Screens />
    </RegistrationProvider>
  )
}

export default Registration
