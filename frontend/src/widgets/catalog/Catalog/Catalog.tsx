'use client'

import { useSearchParams } from 'next/navigation'
import styles from './Catalog.module.scss'
import { useProducts } from '@/api/query/product/useProducts'
import ProductCard from '@/components/ProductCard'
import CatalogSkeleton from './Skeleton/CatalogSkeleton'
import cx from 'clsx'

const Catalog = () => {
  const searchParams = useSearchParams()

  const { data: products } = useProducts(searchParams.toString())

  if (!products) {
    return (
      <section className={styles.catalog}>
        <CatalogSkeleton />
      </section>
    )
  }

  if (!products[0]) {
    return (
      <section className={cx(styles.catalog, styles.centered)}>
        <p>Техника не найдена</p>
      </section>
    )
  }

  return (
    <section className={styles.catalog}>
      {products.map((p, index) => (
        <ProductCard
          key={index}
          product={p}
        />
      ))}
    </section>
  )
}

export default Catalog
