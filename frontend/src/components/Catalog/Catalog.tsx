import { Suspense } from 'react'
import Filters from './Filters/Filters'
import Products from './Products/Products'

const Catalog = () => {
  return (
    <>
      <Filters />
      <Suspense>
        <Products />
      </Suspense>
    </>
  )
}

export default Catalog
