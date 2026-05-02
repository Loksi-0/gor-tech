import type { Product } from '@/types/entities'
import styles from './ProductModal.module.scss'
import Image from 'next/image'
import { formatPrice } from '@/shared/functions/formatPrice'
import Button from '@/components/Button'
import cx from 'clsx'
import { orderStore } from '@/stores/order.store'
import CounterButton from '@/components/CounterButton'

type ProductModalProps = {
  product: Product
  onOrderButtonClick?: () => void
}

const ProductModal = (props: ProductModalProps) => {
  const { product, onOrderButtonClick } = props

  const productFromStore = orderStore.getProduct(product.id)

  return (
    <div className={styles.modal}>
      <Image
        className={styles.modal__image}
        src={product.image}
        width={400}
        height={300}
        alt=''
        loading='lazy'
      />
      <div className={styles.modal__body}>
        <div className={styles.modal__content}>
          <h3>{product.name}</h3>
          <ul className={styles.modal__list}>
            {product.specs.map((p, index) => (
              <li
                key={index}
                className={styles.modal__item}
              >
                <p>{p.name}</p>
                <p className={styles.modal__value}>{p.value}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.modal__bottom}>
          <div className={styles.modal__cost}>
            <p className='h4'>Базовая стоимость</p>
            <p className={cx('no-shrink', 'h4')}>
              {formatPrice(product.value)} / ч.
            </p>
          </div>
          {productFromStore ? (
            <CounterButton
              color='filled'
              onIncrease={() => {
                orderStore.increase(productFromStore.id)
              }}
              onDecrease={() => {
                orderStore.decrease(productFromStore.id)
              }}
              count={productFromStore.amount}
            />
          ) : (
            <Button
              color='filled'
              onClick={onOrderButtonClick}
            >
              Заказать
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductModal
