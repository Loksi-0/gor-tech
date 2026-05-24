'use client'

import type { PopulatedOrder } from '@/types/entities'
import styles from './OrderPopup.module.scss'
import Button from '@/components/Button'
import { useElementScroll } from '@/shared/hooks/useElementScroll/useElementScroll'
import OrderLabel from '@/components/OrderLabel'
import Comment from '@/components/Comment'

const OrderPopup = ({ order }: { order: PopulatedOrder }) => {
  const { scrollTo } = useElementScroll()

  return (
    <div className={styles.popup}>
      <div className={styles.popup__status}>
        <OrderLabel status={order.status} />
      </div>
      <ul className={styles.popup__list}>
        <li className={styles.popup__item}>
          <p className={styles.popup__name}>Номер заявки: </p>
          <p className={styles.popup__value}>№{order.number}</p>
        </li>
        {order.user && (
          <li className={styles.popup__item}>
            <p className={styles.popup__name}>Заказчик: </p>
            <p className={styles.popup__value}>
              {order.user.name} {order.user.phone}
            </p>
          </li>
        )}
        <li className={styles.popup__item}>
          <p className={styles.popup__name}>Менеджер: </p>
          {order.manager ? (
            <p className={styles.popup__value}>
              {order.manager.name} {order.manager.phone}
            </p>
          ) : (
            <p className={styles.popup__value}>Не назначен</p>
          )}
        </li>
      </ul>
      {order.comment && <Comment>{order.comment}</Comment>}
      <Button
        color='filled'
        small
        onClick={() => scrollTo(order.id)}
      >
        Подробнее
      </Button>
    </div>
  )
}

export default OrderPopup
