import { Suspense } from 'react'
import Products from './Products/Products'
import FetchClientFilters from './Filters/FetchClientFilters'
import FetchServerFilters from './Filters/FetchServerFilters'

type CatalogProps = {
  inModal?: boolean
  client?: boolean
}

const Catalog = (props: CatalogProps) => {
  const { client = false, inModal = false } = props

  return (
    <>
      {client ? <FetchClientFilters /> : <FetchServerFilters />}
      <Suspense>
        <Products inModal={inModal} />
      </Suspense>
    </>
  )
}

export default Catalog
