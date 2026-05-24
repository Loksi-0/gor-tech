'use client'

import SearchList from '@/components/SearchList'
import { useActiveOrders } from '@/api/query/order/useActiveOrders'
import OrderItem from './OrderItem'
import { sortByLastOrderChange } from '@/shared/functions/sortByLastOrderChange'

const OrdersList = () => {
  const { data: orders } = useActiveOrders()

  const sortedOrders = orders ? sortByLastOrderChange(orders) : undefined

  return (
    <SearchList
      items={sortedOrders}
      render={(order) => <OrderItem order={order} />}
      placeholder='Поиск по номеру, адресу, имени пользователя или менеджера'
      searchFields={['number', 'user.name', 'manager.name', 'address', 'id']}
    />
  )
}

export default OrdersList
