import { formatPrice } from '@/shared/functions/formatPrice'
import styles from './PriceCounter.module.scss'
import cx from 'clsx'
import { useProducts } from '@/api/query/product/useProducts'
import { orderStore } from '@/stores/order.store'
import { observer } from 'mobx-react-lite'

type PriceCounterProps = {
  workingTime?: number
  urgently: boolean
}

const PriceCounter = observer((props: PriceCounterProps) => {
  const { workingTime, urgently } = props

  const { products, tariff } = orderStore

  const { data: dbProducts } = useProducts()

  if (!dbProducts || !products.at(0) || !tariff || !workingTime) {
    return null
  }

  const filteredDbProducts = dbProducts.filter((item1) => {
    return products.some((item2) => item1.id === item2.id)
  })

  const productsValue =
    products.reduce((acc, item) => {
      const product = filteredDbProducts.find((p) => item.id === p.id)

      if (!product) {
        return 0
      }

      return acc + item.amount * product.value * workingTime
    }, 0) * tariff.coefficient
  const urgentValue = urgently ? tariff.urgentValue : 0

  const totalValue = productsValue + urgentValue + tariff.deliveryValue

  return (
    <section className={styles.counter}>
      <h2 className='h4'>Стоимость</h2>
      <ul className={styles.counter__priceList}>
        {filteredDbProducts.map((p, index) => (
          <li
            key={index}
            className={styles.counter__priceItem}
          >
            <p>{p.name}</p>
            <span className={styles.counter__dots}></span>
            <p className={styles.counter__value}>
              {products[index].amount} x {formatPrice(p.value * workingTime)}
            </p>
          </li>
        ))}
        <li className={styles.counter__priceItem}>
          <p>Коэффициент района</p>
          <span className={styles.counter__dots}></span>
          <p className={cx(styles.counter__coefficient, styles.counter__value)}>
            x{tariff.coefficient}
          </p>
        </li>
        {urgently && (
          <li className={styles.counter__priceItem}>
            <p>Срочность</p>
            <span className={styles.counter__dots}></span>
            <p className={styles.counter__value}>
              {formatPrice(tariff.urgentValue)}
            </p>
          </li>
        )}
        <li className={styles.counter__priceItem}>
          <p>Доставка</p>
          <span className={styles.counter__dots}></span>
          <p className={styles.counter__value}>
            {formatPrice(tariff.deliveryValue)}
          </p>
        </li>
      </ul>
      <div className={styles.counter__priceFinal}>
        <h3>Итого</h3>
        <p className='h3'>{formatPrice(totalValue)}</p>
      </div>
    </section>
  )
})

export default PriceCounter
