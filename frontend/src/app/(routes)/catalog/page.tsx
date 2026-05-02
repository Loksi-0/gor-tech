import Catalog from '@/components/Catalog'
import PageLayout from '@/layouts/PageLayout'

export const dynamic = 'force-dynamic'

const CatalogPage = () => {
  return (
    <PageLayout>
      <Catalog />
    </PageLayout>
  )
}

export default CatalogPage
