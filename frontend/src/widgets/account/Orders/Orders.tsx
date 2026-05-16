'use client'

import { useUserOrders } from '@/api/query/order/useUserOrders'
import { observer } from 'mobx-react-lite'
import { useState } from 'react'
import OrderCard from './OrderCard/OrderCard'
import cx from 'clsx'
import styles from './Orders.module.scss'
import Preloader from '@/components/Preloader'
import ErrorMessage from '@/components/ErrorMessage'

const Orders = observer(() => {
  const { data: orders, error } = useUserOrders()
  const [page, setPage] = useState<'active' | 'history'>('active')

  if (!orders) {
    return (
      <section className={styles.orders}>
        <header className={styles.orders__header}>
          <h3
            className={cx(styles.orders__title, [
              { [styles.active]: page === 'active' }
            ])}
            onClick={() => {
              setPage('active')
            }}
          >
            Активные заявки
          </h3>
          <h3
            className={cx(styles.orders__title, [
              { [styles.active]: page === 'history' }
            ])}
            onClick={() => {
              setPage('history')
            }}
          >
            История заявок
          </h3>
        </header>
        <div className={styles.orders__body}>
          <div className={styles.orders__preloader}>
            <Preloader size={50} />
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <div className={styles.orders__error}>
        <ErrorMessage name='заявки' />
      </div>
    )
  }

  const activeOrders = orders.filter(
    (o) => o.status !== 'finished' && o.status !== 'canceled'
  )
  const historyOrders = orders.filter(
    (o) => o.status === 'finished' || o.status === 'canceled'
  )

  const activeSortedOrders = activeOrders.sort((o1, o2) => {
    const lastChange1 = o1.statusHistory[o1.statusHistory.length - 1].setAt
    const lastChange2 = o2.statusHistory[o2.statusHistory.length - 1].setAt

    return lastChange1 < lastChange2 ? 1 : -1
  })
  const historySortedOrders = historyOrders.sort((o1, o2) => {
    const lastChange1 = o1.statusHistory[o1.statusHistory.length - 1].setAt
    const lastChange2 = o2.statusHistory[o2.statusHistory.length - 1].setAt

    return lastChange1 < lastChange2 ? 1 : -1
  })

  return (
    <section className={styles.orders}>
      <header className={styles.orders__header}>
        <h3
          className={cx(styles.orders__title, [
            { [styles.active]: page === 'active' }
          ])}
          onClick={() => {
            setPage('active')
          }}
        >
          Активные заявки
        </h3>
        <h3
          className={cx(styles.orders__title, [
            { [styles.active]: page === 'history' }
          ])}
          onClick={() => {
            setPage('history')
          }}
        >
          История заявок
        </h3>
      </header>
      <div className={cx(styles.orders__body, 'hide-scrollbar')}>
        {page === 'active' ? (
          activeSortedOrders[0] ? (
            activeSortedOrders.map((o, index) => (
              <OrderCard
                key={index}
                order={o}
                active
              />
            ))
          ) : (
            <div className={styles.orders__notFound}>
              <p>Заявки не найдены</p>
            </div>
          )
        ) : historySortedOrders[0] ? (
          historySortedOrders.map((o, index) => (
            <OrderCard
              key={index}
              order={o}
            />
          ))
        ) : (
          <div className={styles.orders__notFound}>
            <p>Заявки не найдены</p>
          </div>
        )}
      </div>
    </section>
  )
})

export default Orders
