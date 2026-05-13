import { formatPrice } from '@/shared/functions/formatPrice'
import styles from './ProductsWidget.module.scss'
import cx from 'clsx'
import { capitalize } from '@/shared/functions/capitalize'
import type { Product } from '@/types/entities'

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
          <ul className={styles.products__list}>
            {p.specs.map((s, index) => (
              <li
                key={index}
                className={styles.products__item}
              >
                <p className={styles.products__spec}>{capitalize(s.name)}</p>
                <p
                  className={cx(styles.products__spec, styles.products__value)}
                >
                  {s.value}
                </p>
              </li>
            ))}
            <li className={styles.products__item}>
              <p className={styles.products__spec}>Базовая стоимость</p>
              <p className={cx(styles.products__spec, styles.products__value)}>
                {formatPrice(p.value)} / ч
              </p>
            </li>
          </ul>
        </div>
      ))}
    </section>
  )
}

export default ProductsWidget
