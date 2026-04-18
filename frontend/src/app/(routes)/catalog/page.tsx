import PageLayout from '@/layouts/PageLayout'
import Filters from '@/widgets/catalog/Filters'
import Cat from '@/widgets/catalog/Catalog'

type Params = {
  category?: string
}

const Catalog = ({ searchParams }: { searchParams: Promise<Params> }) => {
  return (
    <PageLayout>
      <Filters searchParams={searchParams} />
      <Cat />
    </PageLayout>
  )
}

export default Catalog
