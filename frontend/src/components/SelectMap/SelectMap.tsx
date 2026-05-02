'use client'

import Districts from './Districts'
import styles from './SelectMap.module.scss'
import { MapContainer, TileLayer } from 'react-leaflet'
import UserMarker from './UserMarker'
import { Controller, useFormContext } from 'react-hook-form'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import type { LatLng } from 'leaflet'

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
          <MapContainer
            ref={controllerRef}
            maxBoundsViscosity={1.0}
            maxBounds={[
              [55, 50],
              [65, 70]
            ]}
            className={styles.map}
            center={[56.82917946288138, 60.62333377910795]}
            zoom={8}
          >
            <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
            <Districts />
            <UserMarker
              position={value}
              setPosition={onChange}
            />
          </MapContainer>
        )}
      />
      {error && <p className={styles.map__error}>{error}</p>}
    </div>
  )
}

export default SelectMap
