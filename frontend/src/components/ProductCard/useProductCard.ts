'use client'

import { PAGES } from '@/constants'
import { orderStore } from '@/stores/order.store'
import type { Product } from '@/types/entities'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const useProductCard = (product: Product) => {
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const onOrderButtonClick = () => {
    orderStore.addProduct(product.id)
    router.push(PAGES.ORDER)
  }

  return {
    isModalOpen,
    setIsModalOpen,
    onOrderButtonClick
  }
}

export default useProductCard
