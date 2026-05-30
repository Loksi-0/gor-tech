import AdminPageLayout from '@/layouts/AdminPageLayout'
import ManagersList from '@/widgets/admin/managers'

export const dynamic = 'force-dynamic'

const Managers = () => {
  return (
    <AdminPageLayout>
      <ManagersList />
    </AdminPageLayout>
  )
}

export default Managers
