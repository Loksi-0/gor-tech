'use client'

import useCancelOrder from '@/api/query/order/useCancelOrder'
import { QUERY_KEYS } from '@/constants'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import { confirmStore } from '@/stores/confirm.store'
import { modalStore } from '@/stores/modal.store'
import type { PopulatedOrder } from '@/types/entities'
import { useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

const useOrderCard = (order: PopulatedOrder) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const queryClient = useQueryClient()
  const { mutate: cancel, isPending: isOrderCanceling } = useCancelOrder(
    order.id,
    `Заявка №${order.number} отменена. Теперь ее можно посмотреть во вкладке "История заявок"`
  )

  const onCancel = async () => {
    const confirmed = await confirmStore.ask({
      title: `Отменить заявку №${order.number}?`,
      buttonText: 'Отменить'
    })

    if (confirmed) {
      cancel()
    }
  }

  const onModalOpen = () => {
    modalStore.setOrderStatus(order.status)
    openModal(setIsModalOpen)
    void queryClient.invalidateQueries({
      queryKey: [QUERY_KEYS.ORDERS, order.id]
    })
  }

  const onModalClose = () => {
    closeModal(setIsModalOpen)
  }

  return {
    onCancel,
    isOrderCanceling,
    isModalOpen,
    onModalOpen,
    onModalClose
  }
}

export default useOrderCard
