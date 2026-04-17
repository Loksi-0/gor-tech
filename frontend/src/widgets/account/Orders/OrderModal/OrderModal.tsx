'use client'

import styles from './OrderModal.module.scss'
import { formatTimestamp } from '@/shared/functions/formatTimestamp'
import { capitalize } from '@/shared/functions/capitalize'
import { formatPrice } from '@/shared/functions/formatPrice'
import Button from '@/components/Button'
import useOrder from '@/api/query/order/useOrder'
import { modalStore } from '@/stores/modal.store'
import { useEffect } from 'react'
import { defineLabelName } from '@/shared/functions/defineLabelName'
import cx from 'clsx'

const OrderModal = ({ orderId }: { orderId: string }) => {
  const { data: order } = useOrder(orderId)

  useEffect(() => {
    if (!order) {
      return
    }

    modalStore.setOrderStatus(order.status)
  }, [order])

  if (!order) {
    return null
  }

  return (
    <div className={styles.modal}>
      <section className={styles.modal__section}>
        <ul className={styles.modal__list}>
          <li className={styles.modal__item}>
            <p className={styles.modal__spec}>Дата создания</p>
            <p className={styles.modal__value}>
              {formatTimestamp(order.createdAt)}
            </p>
          </li>
          <li className={styles.modal__item}>
            <p className={styles.modal__spec}>Менеджер</p>
            <p className={styles.modal__value}>
              {order.manager
                ? `${order.manager.name} ${order.manager.phone}`
                : 'Отсутствует'}
            </p>
          </li>
        </ul>
      </section>
      <section className={styles.modal__section}>
        <h2 className='h4'>Детали заявки</h2>
        <ul className={styles.modal__list}>
          <li className={styles.modal__item}>
            <p className={styles.modal__spec}>Адрес</p>
            <p className={styles.modal__value}>{order.address}</p>
          </li>
          <li className={styles.modal__item}>
            <p className={styles.modal__spec}>Дата начала проведения работ</p>
            <p className={styles.modal__value}>
              {formatTimestamp(order.workDate)}
            </p>
          </li>
          <li className={styles.modal__item}>
            <p className={styles.modal__spec}>Длительность проведения работ</p>
            <p className={styles.modal__value}>{order.workingTime} ч.</p>
          </li>
          <li className={styles.modal__item}>
            <p className={styles.modal__spec}>Срочность</p>
            <p className={styles.modal__value}>
              {order.urgently ? 'да' : 'нет'}
            </p>
          </li>
        </ul>
      </section>
      {order.comment && (
        <section className={styles.modal__section}>
          <h2 className='h4'>Комментарий клиента</h2>
          <div className={styles.modal__comment}>{order.comment}</div>
        </section>
      )}
      <section className={styles.modal__section}>
        <h2 className='h4'>Техника</h2>
        {order.products.map((p, index) => (
          <div
            key={index}
            className={styles.modal__product}
          >
            <div className={styles.modal__productHeader}>
              <p>{p.name}</p>
              <p className={styles.modal__value}>{p.amount} ед.</p>
            </div>
            <ul className={styles.modal__list}>
              {p.specs.map((s, index) => (
                <li
                  key={index}
                  className={styles.modal__item}
                >
                  <p className={styles.modal__spec}>{capitalize(s.name)}</p>
                  <p className={cx(styles.modal__spec, styles.modal__value)}>
                    {s.value}
                  </p>
                </li>
              ))}
              <li className={styles.modal__item}>
                <p className={styles.modal__spec}>Базовая стоимость</p>
                <p className={cx(styles.modal__spec, styles.modal__value)}>
                  {formatPrice(p.valueAtCheckout)} / ч
                </p>
              </li>
            </ul>
          </div>
        ))}
      </section>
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
                    Статус изменен на &quot;{defineLabelName(s.status)}&quot;
                  </td>
                  <td>{s.issuer?.name}</td>
                  <td>{formatTimestamp(s.setAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default OrderModal
