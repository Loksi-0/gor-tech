'use client'

import { GeoJSON, Popup } from 'react-leaflet'
import { useDistricts } from '@/api/query/district/useDistricts'
import { useTariffs } from '@/api/query/tariff/useTariffs'
import { scaleColor } from '@/shared/functions/scaleColor'
import { Fragment, useState, type ReactNode } from 'react'
import type { District, Tariff } from '@/types/entities'
import type { LatLng } from 'leaflet'

type MapDistrictsProps = {
  // eslint-disable-next-line no-unused-vars
  popupRender?: (t: Tariff, d: District) => ReactNode
}

const MapDistricts = ({ popupRender }: MapDistrictsProps) => {
  const [popupData, setPopupData] = useState<{
    districtId: string
    tariffId: string
    coordinates: LatLng
  } | null>(null)
  const { data: districts } = useDistricts()
  const { data: tariffs } = useTariffs()

  if (!districts || !tariffs) {
    return null
  }

  const popupTariff = tariffs.find((t) => t.id === popupData?.tariffId)
  const popupDistrict = districts.find((d) => d.id === popupData?.districtId)

  const minCoefficient = tariffs.reduce(
    (min, obj) => (obj.coefficient < min.coefficient ? obj : min),
    tariffs[0]
  ).coefficient
  const maxCoefficient = tariffs.reduce(
    (max, obj) => (obj.coefficient > max.coefficient ? obj : max),
    tariffs[0]
  ).coefficient

  return districts.map((d) => {
    const tariff = tariffs.find((t) => t.districtId === d.id)

    if (!tariff) {
      return null
    }
    const color = scaleColor(tariff.coefficient, {
      min: minCoefficient,
      max: maxCoefficient
    })

    return (
      <Fragment key={JSON.stringify(d.location)}>
        <GeoJSON
          style={{
            color: color,
            fillColor: color,
            fillOpacity: 0.25,
            weight: 3,
            opacity: 0.4
          }}
          data={d.location}
          onEachFeature={(feature, layer) => {
            if (!popupRender) {
              return
            }

            layer.on({
              click: (e) => {
                setPopupData({
                  coordinates: e.latlng,
                  districtId: d.id,
                  tariffId: tariff.id
                })
              }
            })
          }}
        />
        {popupData && popupTariff && popupDistrict && popupRender && (
          <Popup position={popupData.coordinates}>
            {popupRender(popupTariff, popupDistrict)}
          </Popup>
        )}
      </Fragment>
    )
  })
}

export default MapDistricts
