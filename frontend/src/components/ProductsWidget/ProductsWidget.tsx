import { formatPrice } from '@/shared/functions/formatPrice'
import styles from './ProductsWidget.module.scss'
import cx from 'clsx'
import { capitalize } from '@/shared/functions/capitalize'
import type { Product } from '@/types/entities'
import List from '../List'

type ProductsWidgetProps = {
  products: {
    name: string
    amount: number
    specs: Product['specs']
    value: number
  }[]
}

const ProductsWidget = ({ products }: ProductsWidgetProps) => {
  return (
    <section className={styles.products}>
      <h2 className='h4'>Техника</h2>
      {products.map((p, index) => (
        <div
          key={index}
          className={styles.products__product}
        >
          <div className={styles.products__header}>
            <p>{p.name}</p>
            <p className={styles.products__value}>{p.amount} ед.</p>
          </div>
          <List
            items={[
              ...p.specs.map((s) => ({
                name: capitalize(s.name),
                value: s.value
              })),
              {
                name: 'Базовая стоимость',
                value: formatPrice(p.value)
              }
            ]}
          />
        </div>
      ))}
    </section>
  )
}

export default ProductsWidget
