'use client'

import { useSearchParams } from 'next/navigation'
import styles from './Products.module.scss'
import { useProducts } from '@/api/query/product/useProducts'
import ProductCard from '@/components/ProductCard'
import ProductsSkeleton from './Skeleton/ProductsSkeleton'
import cx from 'clsx'
import { orderStore } from '@/stores/order.store'
import { PAGES } from '@/constants'
import { useRouter } from 'next/navigation'

const Products = ({ inModal = false }: { inModal?: boolean }) => {
  const searchParams = useSearchParams()
  const router = useRouter()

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
          style={inModal ? 'rounded' : 'default'}
          onOrderButtonClick={() => {
            orderStore.addProduct(p.id)

            if (!inModal) {
              router.push(PAGES.ORDER)
            }
          }}
        />
      ))}
    </section>
  )
}

export default Products
