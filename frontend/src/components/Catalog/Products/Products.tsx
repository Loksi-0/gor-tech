'use client'

import { useSearchParams } from 'next/navigation'
import styles from './Products.module.scss'
import { useProducts } from '@/api/query/product/useProducts'
import ProductCard from '@/components/ProductCard'
import ProductsSkeleton from './Skeleton/ProductsSkeleton'
import cx from 'clsx'

const Products = () => {
  const searchParams = useSearchParams()

  const { data: products } = useProducts(searchParams.toString())

  if (!products) {
    return (
      <section className={styles.products}>
        <ProductsSkeleton />
      </section>
    )
  }

  if (!products[0]) {
    return (
      <section className={cx(styles.products, styles.centered)}>
        <p>Техника не найдена</p>
      </section>
    )
  }

  return (
    <section className={styles.products}>
      {products.map((p, index) => (
        <ProductCard
          key={index}
          product={p}
        />
      ))}
    </section>
  )
}

export default Products
