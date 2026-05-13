import ClientHeader from './ClientHeader'
import ServerHeader from './ServerHeader'

const Header = ({ client = false }: { client?: boolean }) => {
  return client ? <ClientHeader /> : <ServerHeader />
}

export default Header
