import { Suspense } from 'react'
import Filters from './Filters/Filters'
import Products from './Products/Products'

type Params = {
  category?: string
}

const Catalog = ({ searchParams }: { searchParams: Promise<Params> }) => {
  return (
    <>
      <Filters searchParams={searchParams} />
      <Suspense>
        <Products />
      </Suspense>
    </>
  )
}

export default Catalog
