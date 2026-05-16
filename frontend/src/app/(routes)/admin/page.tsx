import { ADMIN_PAGES } from '@/constants'
import { redirect } from 'next/navigation'

const Admin = () => {
  return redirect(ADMIN_PAGES.ORDERS)
}

export default Admin
