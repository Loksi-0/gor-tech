'use client'

import { useTariffByLocation } from '@/api/query/tariff/useTariffByLocation'
import type { LatLng } from 'leaflet'
import { Marker, Tooltip } from 'react-leaflet'
import Preloader from '../Preloader'
import { formatPrice } from '@/shared/functions/formatPrice'
import styles from './SelectMap.module.scss'
import { orderStore } from '@/stores/order.store'
import { useEffect } from 'react'
import CustomMarker from '../CustomMarker'

type TariffMarkerProps = {
  position: LatLng
}

const TariffMarker = (props: TariffMarkerProps) => {
  const { position } = props

  const { data: tariff, error } = useTariffByLocation(position)

  useEffect(() => {
    if (tariff) {
      orderStore.setTariff(tariff)
    }
  }, [tariff])

  if (error) {
    return (
      <CustomMarker position={position}>
        <Tooltip permanent>
          <div className={styles.marker}>{error.message}</div>
        </Tooltip>
      </CustomMarker>
    )
  }

  if (!tariff) {
    return (
      <CustomMarker position={position}>
        <Tooltip permanent>
          <Preloader size={25} />
        </Tooltip>
      </CustomMarker>
    )
  }

  return (
    <CustomMarker position={position}>
      <Tooltip permanent>
        <div className={styles.marker}>
          <h5>Тариф района</h5>
          <div className={styles.marker__body}>
            <p>Коэфициент: {tariff.coefficient}</p>
            <p>Стоимость доставки: {formatPrice(tariff.deliveryValue)}</p>
            <p>Доплата за срочность: {formatPrice(tariff.urgentValue)}</p>
          </div>
          <p className={styles.marker__selected}>Локация выбрана</p>
        </div>
      </Tooltip>
    </CustomMarker>
  )
}

export default TariffMarker
