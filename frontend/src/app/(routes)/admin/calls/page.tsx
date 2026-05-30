import AdminPageLayout from '@/layouts/AdminPageLayout'
import CallsList from '@/widgets/admin/calls'

export const dynamic = 'force-dynamic'

const Orders = () => {
  return (
    <AdminPageLayout>
      <CallsList />
    </AdminPageLayout>
  )
}

export default Orders
