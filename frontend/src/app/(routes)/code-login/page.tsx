import { CodeLoginProvider } from '@/contexts/CodeLoginContext/CodeLoginContext'
import Screens from '@/widgets/codeLogin/Screens'

const CodeLogin = () => {
  return (
    <CodeLoginProvider>
      <Screens />
    </CodeLoginProvider>
  )
}

export default CodeLogin
