'use client'

import Districts from './Districts'
import styles from './SelectMap.module.scss'
import { MapContainer, TileLayer } from 'react-leaflet'
import UserMarker from './UserMarker'
import { Controller, useFormContext } from 'react-hook-form'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import type { LatLng } from 'leaflet'
import Map from '../Map/Map'

type SelectMapProps = {
  name: string
  error?: string
}

const SelectMap = (props: SelectMapProps) => {
  const { name, error } = props

  const { control } = useFormContext()
  const containerRef = useAutoAnimate([error], { width: false })

  return (
    <div
      className={styles.map__container}
      ref={containerRef}
    >
      <Controller<Record<string, LatLng>, string>
        name={name}
        control={control}
        render={({ field: { onChange, value, ref: controllerRef } }) => (
          <Map ref={controllerRef}>
            <Districts />
            <UserMarker
              position={value}
              setPosition={onChange}
            />
          </Map>
        )}
      />
      {error && <p className={styles.map__error}>{error}</p>}
    </div>
  )
}

export default SelectMap
