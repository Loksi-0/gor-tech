'use client'

import type { PopulatedOrder } from '@/types/entities'
import styles from './OrderCard.module.scss'
import OrderLabel from '@/components/OrderLabel'
import Button from '@/components/Button'
import { formatTimestamp } from '@/shared/functions/formatTimestamp'
import useOrderCard from './useOrderCard'
import Modal from '@/components/Modal'
import OrderModal from './OrderModal/OrderModal'
import { formatPrice } from '@/shared/functions/formatPrice'
import type {
  DetailedHTMLProps,
  HTMLAttributes,
  PropsWithChildren
} from 'react'
import Comment from '../Comment'
import List from '../List'

type OrderCardProps = PropsWithChildren<{
  order: PopulatedOrder
  repeatOrder?: boolean
  active?: boolean
  admin?: boolean
}> &
  DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>

const OrderCard = (props: OrderCardProps) => {
  const {
    children,
    order,
    repeatOrder = true,
    active = false,
    admin = false,
    ...rest
  } = props

  const { onCancel, isOrderCanceling, isModalOpen, onModalOpen, onModalClose } =
    useOrderCard(order)

  const listItems = [
    ...(admin
      ? [
          {
            name: 'Пользователь',
            value: order.user
              ? `${order.user.name} ${order.user.phone}`
              : 'Отсутствует'
          }
        ]
      : []),
    {
      name: 'Адрес',
      value: order.address
    },
    {
      name: 'Дата создания',
      value: formatTimestamp(order.createdAt)
    },
    {
      name: 'Дата начала проведения работ',
      value: formatTimestamp(order.workDate)
    },
    {
      name: 'Длительность проведения работ',
      value: `${String(order.workingTime)} ч.`
    }
  ]

  return (
    <div
      {...rest}
      className='card'
    >
      <Modal
        title={`Заявка №${order.number}`}
        isOpen={isModalOpen}
        onClose={onModalClose}
        inOrder
      >
        <OrderModal
          orderId={order.id}
          repeatOrder={repeatOrder}
          admin={admin}
        />
      </Modal>
      <header className={styles.card__header}>
        <OrderLabel status={order.status} />
        <h3>№{order.number}</h3>
      </header>
      <List items={listItems} />
      {order.comment && <Comment>{order.comment}</Comment>}
      <h4>Стоимость: {formatPrice(order.value)}</h4>
      <div className={styles.card__buttons}>
        <Button
          color='filled'
          onClick={onModalOpen}
        >
          Подробнее
        </Button>
        {children}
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
