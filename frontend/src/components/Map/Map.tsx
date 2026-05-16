'use client'

import { MapContainer, TileLayer } from 'react-leaflet'
import styles from './Map.module.scss'
import { forwardRef, type PropsWithChildren } from 'react'
import type { MapRef } from 'react-leaflet/MapContainer'

const Map = forwardRef<MapRef, PropsWithChildren>(
  ({ children, ...rest }, ref) => {
    return (
      <MapContainer
        ref={ref}
        maxBoundsViscosity={1.0}
        maxBounds={[
          [53, 50],
          [65, 75]
        ]}
        className={styles.map}
        center={[56.82917946288138, 60.62333377910795]}
        zoom={8}
        minZoom={6}
        {...rest}
      >
        <TileLayer url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png' />
        {children}
      </MapContainer>
    )
  }
)

export default Map
