'use client'

import type { Product } from '@/types/entities'
import styles from './ProductCard.module.scss'
import Image from 'next/image'
import { formatPrice } from '@/shared/functions/formatPrice'
import Button from '../Button'
import cx from 'clsx'
import Modal from '../Modal'
import ProductModal from './ProductModal/ProductModal'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import { observer } from 'mobx-react-lite'
import { orderStore } from '@/stores/order.store'
import CounterButton from '../CounterButton'
import { useState } from 'react'
import EditProductModal from './EditProductModal/EditProductModal'
import { confirmStore } from '@/stores/confirm.store'
import { useRemoveProduct } from '@/api/query/product/useRemoveProduct'

type ProductCardProps = {
  product: Product
  onOrderButtonClick?: () => void
  editable?: boolean
  style?: 'default' | 'rounded'
}

const ProductCard = observer((props: ProductCardProps) => {
  const {
    product,
    style = 'default',
    editable = false,
    onOrderButtonClick
  } = props

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const productFromStore = orderStore.getProduct(product.id)
  const { mutate: remove, isPending: isRemovePending } = useRemoveProduct()

  const onRemove = async () => {
    const isConfirmed = await confirmStore.ask({
      title: 'Удалить технику?',
      buttonText: 'Удалить'
    })

    if (!isConfirmed) {
      return
    }

    remove(product.id)
  }

  return (
    <>
      <Modal
        isOpen={isModalOpen}
        title='Подробная информация'
        onClose={() => {
          closeModal(setIsModalOpen)
        }}
      >
        <ProductModal
          onOrderButtonClick={onOrderButtonClick}
          product={product}
        />
      </Modal>
      <Modal
        isOpen={isEditModalOpen}
        title='Изменение товара'
        onClose={() => {
          closeModal(setIsEditModalOpen)
        }}
      >
        <EditProductModal product={product} />
      </Modal>
      <div
        className={cx(styles.card, [
          {
            [styles.rounded]: style === 'rounded'
          }
        ])}
      >
        <Image
          className={styles.card__image}
          src={product.image}
          width={170}
          height={150}
          alt=''
          loading='lazy'
          draggable='false'
        />
        <h2 className={cx('h3', styles.card__title)}>{product.name}</h2>
        <ul className={styles.card__list}>
          {product.specs.slice(0, 2).map((s, index) => (
            <li
              key={index}
              className={styles.card__item}
            >
              <p className='subtitle'>{s.name}</p>
              <p className={cx(styles.card__value, 'subtitle')}>{s.value}</p>
            </li>
          ))}
          <li className={styles.card__cost}>
            <p className='subtitle'>Баз. стоимость</p>
            <p className={cx(styles.card__value, 'subtitle', 'no-shrink')}>
              {formatPrice(product.value)} / ч.
            </p>
          </li>
        </ul>
        <div className={styles.card__buttons}>
          {editable ? (
            <>
              <Button
                color='outlined'
                onClick={() => {
                  openModal(setIsModalOpen)
                }}
                small
              >
                Подробнее
              </Button>
              <Button
                color='filled'
                onClick={() => {
                  openModal(setIsEditModalOpen)
                }}
                small
              >
                Изменить
              </Button>
              <Button
                color='redPale'
                loading={isRemovePending}
                onClick={() => {
                  void onRemove()
                }}
                small
              >
                Удалить
              </Button>
            </>
          ) : (
            <>
              <Button
                color='outlined'
                onClick={() => {
                  openModal(setIsModalOpen)
                }}
                small
              >
                Подробнее
              </Button>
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
                  small
                >
                  Заказать
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
})

export default ProductCard
