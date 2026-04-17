'use client'

import type { PopulatedOrder } from '@/types/entities'
import styles from './OrderCard.module.scss'
import OrderLabel from '@/components/OrderLabel'
import Button from '@/components/Button'
import { formatTimestamp } from '@/shared/functions/formatTimestamp'
import useOrderCard from './useOrderCard'
import Modal from '@/components/Modal'
import OrderModal from '../OrderModal/OrderModal'
import { formatPrice } from '@/shared/functions/formatPrice'
import cx from 'clsx'

type OrderCardProps = {
  order: PopulatedOrder
  active?: boolean
}

const OrderCard = (props: OrderCardProps) => {
  const { order, active = false } = props

  const { onCancel, isOrderCanceling, isModalOpen, onModalOpen, onModalClose } =
    useOrderCard(order)

  return (
    <div className={styles.card}>
      <Modal
        title={`Заявка №${order.number}`}
        isOpen={isModalOpen}
        onClose={onModalClose}
        inOrder
      >
        <OrderModal orderId={order.id} />
      </Modal>
      <header className={styles.card__header}>
        <OrderLabel status={order.status} />
        <h3>№{order.number}</h3>
      </header>
      <ul className={styles.card__specs}>
        <li className={styles.card__spec}>
          <p className={styles.card__name}>Адрес</p>
          <p className={styles.card__value}>{order.address}</p>
        </li>
        <li className={styles.card__spec}>
          <p className={styles.card__name}>Дата создания</p>
          <p className={styles.card__value}>
            {formatTimestamp(order.createdAt)}
          </p>
        </li>
        <li className={styles.card__spec}>
          <p className={styles.card__name}>Дата начала проведения работ</p>
          <p className={styles.card__value}>
            {formatTimestamp(order.workDate)}
          </p>
        </li>
        <li className={styles.card__spec}>
          <p className={styles.card__name}>Длительность проведения работ</p>
          <p className={cx(styles.card__value, 'no-shrink')}>
            {order.workingTime} ч.
          </p>
        </li>
      </ul>
      <h4>Стоимость: {formatPrice(order.value)}</h4>
      <div className={styles.card__buttons}>
        <Button
          color='filled'
          onClick={onModalOpen}
        >
          Подробнее
        </Button>
        {active && (
          <Button
            color='outlined'
            onClick={() => {
              void onCancel()
            }}
            loading={isOrderCanceling}
          >
            Отменить заявку
          </Button>
        )}
      </div>
    </div>
  )
}

export default OrderCard
