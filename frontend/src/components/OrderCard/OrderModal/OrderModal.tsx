'use client'

import styles from './OrderModal.module.scss'
import { formatTimestamp } from '@/shared/functions/formatTimestamp'
import { formatPrice } from '@/shared/functions/formatPrice'
import Button from '@/components/Button'
import { modalStore } from '@/stores/modal.store'
import { useEffect, useState } from 'react'
import { defineStatusName } from '@/shared/functions/defineStatusName'
import cx from 'clsx'
import Modal from '@/components/Modal'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import RepeatOrderModal from '../RepeatOrderModal/RepeatOrderModal'
import { orderStore } from '@/stores/order.store'
import ProductsWidget from '@/components/ProductsWidget'
import { useOrder } from '@/api/query/order/useOrder'
import useUserOrder from '@/api/query/order/useUserOrder'
import Comment from '@/components/Comment'
import List from '@/components/List'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { ModalContext } from '@/components/Modal'

type OrderModalProps = {
  orderId: string
  admin?: boolean
  repeatOrder?: boolean
}

const OrderModal = (props: OrderModalProps) => {
  const { orderId, repeatOrder = true, admin = false } = props

  const orderQuery = useOrder(orderId)
  const userOrderQuery = useUserOrder(orderId)
  const { data: order } = admin ? orderQuery : userOrderQuery
  const [isRepeatOpen, setIsRepeatOpen] = useState(false)
  const { onClose: onRepeatModalClose } = useCustomContext(ModalContext)

  useEffect(() => {
    if (!order) {
      return
    }

    modalStore.setOrderStatus(order.status)
  }, [order])

  if (!order) {
    return null
  }

  const filteredProducts = order.products.map((p) => ({
    ...p,
    value: p.valueAtCheckout
  }))

  const infoList = [
    {
      name: 'Дата создания',
      value: formatTimestamp(order.createdAt)
    },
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
      name: 'Менеджер',
      value: order.manager
        ? `${order.manager.name} ${order.manager.phone}`
        : 'Отсутствует'
    }
  ]

  const detailsList = [
    {
      name: 'Адрес',
      value: order.address
    },
    {
      name: 'Дата начала проведения работ',
      value: formatTimestamp(order.workDate)
    },
    {
      name: 'Длительность проведения работ',
      value: `${String(order.workingTime)} ч.`
    },
    {
      name: 'Срочность',
      value: order.urgently ? 'да' : 'нет'
    }
  ]

  return (
    <div className={styles.modal}>
      {repeatOrder && (
        <Modal
          isOpen={isRepeatOpen}
          onClose={() => {
            orderStore.clearProducts()
            closeModal(setIsRepeatOpen)
          }}
          title='Повторить заявку'
        >
          <RepeatOrderModal
            onClose={() => {
              orderStore.clearProducts()
              closeModal(setIsRepeatOpen)
              onRepeatModalClose()
            }}
          />
        </Modal>
      )}
      <section className={styles.modal__section}>
        <List items={infoList} />
      </section>
      <section className={styles.modal__section}>
        <h2 className='h4'>Детали заявки</h2>
        <List items={detailsList} />
      </section>
      {order.comment && (
        <section className={styles.modal__section}>
          <h2 className='h4'>Комментарий клиента</h2>
          <Comment>{order.comment}</Comment>
        </section>
      )}
      <ProductsWidget products={filteredProducts} />
      <section className={styles.modal__section}>
        <h2 className='h4'>Стоимость</h2>
        <ul className={styles.modal__priceList}>
          {order.products.map((p, index) => (
            <li
              key={index}
              className={styles.modal__priceItem}
            >
              <p>{p.name}</p>
              <span className={styles.modal__dots}></span>
              <p className={styles.modal__value}>
                {p.amount} x{' '}
                {formatPrice(p.valueAtCheckout * order.workingTime)}
              </p>
            </li>
          ))}
          <li className={styles.modal__priceItem}>
            <p>Коэффициент района</p>
            <span className={styles.modal__dots}></span>
            <p className={cx(styles.modal__coefficient, styles.modal__value)}>
              x{order.tariff.coefficientAtCheckout}
            </p>
          </li>
          {order.urgently && (
            <li className={styles.modal__priceItem}>
              <p>Срочность</p>
              <span className={styles.modal__dots}></span>
              <p className={styles.modal__value}>
                {formatPrice(order.tariff.urgentValueAtCheckout)}
              </p>
            </li>
          )}
          <li className={styles.modal__priceItem}>
            <p>Доставка</p>
            <span className={styles.modal__dots}></span>
            <p className={styles.modal__value}>
              {formatPrice(order.tariff.deliveryValueAtCheckout)}
            </p>
          </li>
        </ul>
        <div className={styles.modal__priceFinal}>
          <h3>Итого</h3>
          <p className='h3'>{formatPrice(order.value)}</p>
        </div>
      </section>
      {order.documentLink && (
        <section className={styles.modal__section}>
          <h2 className='h4'>Счёт и документы</h2>
          <Button
            className={styles.modal__download}
            color='filled'
          >
            <a
              href={order.documentLink}
              download
            >
              Скачать счет для оплаты
            </a>
          </Button>
        </section>
      )}
      <section className={styles.modal__section}>
        <h2 className='h4'>История изменений</h2>
        <div className={cx(styles.modal__table, 'hide-scrollbar')}>
          <table>
            <thead>
              <tr>
                <th>Статус</th>
                <th>Менеджер</th>
                <th>Дата и время</th>
              </tr>
            </thead>
            <tbody>
              {[...order.statusHistory].reverse().map((s, index) => (
                <tr key={index}>
                  <td>
                    Статус изменен на &quot;{defineStatusName(s.status)}&quot;
                  </td>
                  <td>{s.issuer?.name}</td>
                  <td>{formatTimestamp(s.setAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {repeatOrder && (
        <footer className={styles.modal__footer}>
          <Button
            color='filled'
            onClick={() => {
              orderStore.setProducts(order.products)
              orderStore.clearTariff()
              openModal(setIsRepeatOpen)
            }}
          >
            Повторить заявку
          </Button>
        </footer>
      )}
    </div>
  )
}

export default OrderModal
