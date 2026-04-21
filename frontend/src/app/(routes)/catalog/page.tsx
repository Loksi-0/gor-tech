import PageLayout from '@/layouts/PageLayout'
import Filters from '@/widgets/catalog/Filters'
import Cat from '@/widgets/catalog/Catalog'
import { Suspense } from 'react'

type Params = {
  category?: string
}

const Catalog = ({ searchParams }: { searchParams: Promise<Params> }) => {
  return (
    <PageLayout>
      <Filters searchParams={searchParams} />
      <Suspense>
        <Cat />
      </Suspense>
    </PageLayout>
  )
}

export default Catalog
