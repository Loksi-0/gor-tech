'use client'

import dynamic from 'next/dynamic'

const OrdersMap = dynamic(() => import('./OrdersMap'), {
  ssr: false
})

export default OrdersMap
