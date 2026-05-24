'use client'

import { useActiveOrders } from '@/api/query/order/useActiveOrders'
import Map from '@/components/Map'
import { Popup } from 'react-leaflet'
import { observer } from 'mobx-react-lite'
import CustomMarker from '@/components/CustomMarker'
import { defineOrderColor } from '@/shared/functions/defineStatusName'
import OrderPopup from './OrderPopup'

const OrdersMap = observer(() => {
  const { data: orders } = useActiveOrders()

  return (
    <Map>
      {orders &&
        orders.map((o, i) => (
          <CustomMarker
            key={i}
            position={o.location}
            color={defineOrderColor(o.status)}
          >
            <Popup maxWidth={600}>
              <OrderPopup order={o} />
            </Popup>
          </CustomMarker>
        ))}
    </Map>
  )
})

export default OrdersMap
