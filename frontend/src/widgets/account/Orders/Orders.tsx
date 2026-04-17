'use client'

import { useOrders } from '@/api/query/order/useOrders'
import Error from './Error/Error'
import { observer } from 'mobx-react-lite'
import { useState } from 'react'
import OrderCard from './OrderCard/OrderCard'
import cx from 'clsx'
import styles from './Orders.module.scss'
import Preloader from '@/components/Preloader'

const Orders = observer(() => {
  const { data: orders, isLoading, isFetched, error } = useOrders()
  const [page, setPage] = useState<'active' | 'history'>('active')

  if (isLoading || !isFetched) {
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
    return <Error />
  }

  const activeFilteredOrders = orders
    ? orders.filter((o) => o.status !== 'finished' && o.status !== 'canceled')
    : null
  const historyFilteredOrders = orders
    ? orders.filter((o) => o.status === 'finished' || o.status === 'canceled')
    : null
  const activeOrders = activeFilteredOrders?.[0] ? activeFilteredOrders : null
  const historyOrders = historyFilteredOrders?.[0]
    ? historyFilteredOrders
    : null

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
          activeOrders ? (
            activeOrders.map((o, index) => (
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
        ) : historyOrders ? (
          historyOrders.map((o, index) => (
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
