import AdminPageLayout from '@/layouts/AdminPageLayout'
import ProductsList from '@/widgets/admin/products'

export const dynamic = 'force-dynamic'

const Products = () => {
  return (
    <AdminPageLayout>
      <ProductsList />
    </AdminPageLayout>
  )
}

export default Products
