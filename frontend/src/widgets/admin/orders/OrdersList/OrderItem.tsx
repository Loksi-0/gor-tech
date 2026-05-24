'use client'

import type { PlainOrder, PopulatedOrder } from '@/types/entities'
import { useConfirmOrder } from '@/api/query/order/useConfirmOrder'
import { useChangeStatusOrder } from '@/api/query/order/useChangeStatusOrder'
import OrderCard from '@/components/OrderCard'
import Button from '@/components/Button'
import { useAdminCancelOrder } from '@/api/query/order/useAdminCancelOrder'
import { defineStatusActionName } from '@/shared/functions/defineStatusName'
import { getNextStatus } from '@/shared/functions/getNextStatus'
import { useFinishOrder } from '@/api/query/order/useFinishOrder'
import type { ReactNode } from 'react'
import { useElementScroll } from '@/shared/hooks/useElementScroll/useElementScroll'
import styles from './OrderItem.module.scss'

const OrderItem = ({ order }: { order: PopulatedOrder }) => {
  const confirmMutation = useConfirmOrder(order.id, true)
  const cancelMutation = useAdminCancelOrder(order.id, true)
  const finishMutation = useFinishOrder(order.id, true)
  const changeStatusMutation = useChangeStatusOrder(order.id, true)

  const { scrollTo } = useElementScroll()

  const defineChangeStatusFunction = (status: PlainOrder['status']) => {
    if (status === 'confirmed') {
      return {
        needsStatus: false,
        mutation: confirmMutation
      }
    }
    if (status === 'finished') {
      return {
        needsStatus: false,
        mutation: finishMutation
      }
    }
    if (status === 'canceled') {
      return {
        needsStatus: false,
        mutation: cancelMutation
      }
    }

    return {
      needsStatus: true,
      mutation: changeStatusMutation
    }
  }

  const renderButton = (
    nextStatus: PlainOrder['status'],
    callback: (
      // eslint-disable-next-line no-unused-vars
      data: ReturnType<typeof defineChangeStatusFunction>
    ) => ReactNode
  ) => {
    const data = defineChangeStatusFunction(nextStatus)

    return callback(data)
  }

  return (
    <OrderCard
      repeatOrder={false}
      order={order}
      data-js-id={order.id}
      admin
    >
      {getNextStatus(order.status).map((status, i) =>
        renderButton(
          status,
          ({ needsStatus, mutation: { isPending, mutate } }) => (
            <Button
              className={styles.button}
              key={i}
              color={status === 'canceled' ? 'redPale' : 'green'}
              onClick={() => {
                mutate(...(needsStatus ? [status] : []), {
                  onSuccess: () => {
                    scrollTo(order.id)
                  }
                })
              }}
              loading={isPending}
              animate
            >
              {defineStatusActionName(status)}
            </Button>
          )
        )
      )}
    </OrderCard>
  )
}

export default OrderItem
