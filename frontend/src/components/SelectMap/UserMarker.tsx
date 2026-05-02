'use client'

import type { LatLng } from 'leaflet'
import { useMapEvents } from 'react-leaflet'
import TariffMarker from './TariffMarker'

type UserMarkerProps = {
  position: LatLng | null
  setPosition: (...event: unknown[]) => void
}

const UserMarker = (props: UserMarkerProps) => {
  const { position, setPosition } = props

  const map = useMapEvents({
    click: (e) => {
      setPosition(e.latlng)
      map.flyTo(e.latlng)
    }
  })

  return position ? <TariffMarker position={position} /> : null
}

export default UserMarker
