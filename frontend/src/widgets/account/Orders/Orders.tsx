import catchError from '@/shared/functions/catchError'
import styles from './Orders.module.scss'
import Error from './Error/Error'
import { OrdersService } from '@/api/services'

const Orders = catchError(async () => {
  const orders = await OrdersService.getAllByUser()

  return (
    <div>
      {orders.map((e) => {
        return <div>{e.id}</div>
      })}
    </div>
  )
}, Error)

export default Orders
