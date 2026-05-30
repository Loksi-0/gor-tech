import AdminPageLayout from '@/layouts/AdminPageLayout'
import CategoryList from '@/widgets/admin/categories'

export const dynamic = 'force-dynamic'

const Categories = () => {
  return (
    <AdminPageLayout>
      <CategoryList />
    </AdminPageLayout>
  )
}

export default Categories
