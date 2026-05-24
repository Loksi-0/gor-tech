import AdminPageLayout from '@/layouts/AdminPageLayout'
import UsersList from '@/widgets/admin/users'

const Users = () => {
  return (
    <AdminPageLayout>
      <UsersList />
    </AdminPageLayout>
  )
}

export default Users
