import Catalog from '@/components/Catalog'
import PageLayout from '@/layouts/PageLayout'

type Params = {
  category?: string
}

const CatalogPage = ({ searchParams }: { searchParams: Promise<Params> }) => {
  return (
    <PageLayout>
      <Catalog searchParams={searchParams} />
    </PageLayout>
  )
}

export default CatalogPage
