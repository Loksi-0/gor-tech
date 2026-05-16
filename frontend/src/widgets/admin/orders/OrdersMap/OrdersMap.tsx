'use client'

import { useActiveOrders } from '@/api/query/order/useActiveOrders'
import styles from './OrdersMap.module.scss'
import Map from '@/components/Map'
import { Popup } from 'react-leaflet'
import { observer } from 'mobx-react-lite'
import CustomMarker from '@/components/CustomMarker'
import { defineOrderColor } from '@/shared/functions/defineLabelName'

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
            <Popup>
              <ul>
                <li>{o.user?.name}</li>
              </ul>
            </Popup>
          </CustomMarker>
        ))}
    </Map>
  )
})

export default OrdersMap
