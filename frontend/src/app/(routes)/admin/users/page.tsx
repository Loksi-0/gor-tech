import AdminPageLayout from '@/layouts/AdminPageLayout'
import UsersList from '@/widgets/admin/users'

export const dynamic = 'force-dynamic'

const Users = () => {
  return (
    <AdminPageLayout>
      <UsersList />
    </AdminPageLayout>
  )
}

export default Users
