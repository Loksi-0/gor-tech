import AdminPageLayout from '@/layouts/AdminPageLayout'
import OrdersList from '@/widgets/admin/orders/OrdersList'
import OrdersMap from '@/widgets/admin/orders/OrdersMap'

export const dynamic = 'force-dynamic'

const Orders = () => {
  return (
    <AdminPageLayout>
      <OrdersMap />
      <OrdersList />
    </AdminPageLayout>
  )
}

export default Orders
