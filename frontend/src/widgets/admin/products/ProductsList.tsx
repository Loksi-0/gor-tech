'use client'

import Skeleton from '@/components/Skeleton'
import GridPageLayout from '@/layouts/GridPageLayout'
import { useProducts } from '@/api/query/product/useProducts'
import ProductCard from '@/components/ProductCard'
import CreateProductModal from './CreateProductModal/CreateProductModal'

const ProductsList = () => {
  const { data: products } = useProducts()

  return (
    <GridPageLayout
      buttonText='Добавить технику'
      modalTitle='Создание техники'
      modal={CreateProductModal}
    >
      {products ? (
        products.map((p, i) => (
          <ProductCard
            key={i}
            editable
            product={p}
          />
        ))
      ) : (
        <>
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
        </>
      )}
    </GridPageLayout>
  )
}

export default ProductsList
