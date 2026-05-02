'use client'

import { GeoJSON } from 'react-leaflet'
import { useDistricts } from '@/api/query/district/useDistricts'
import { useTariffs } from '@/api/query/tariff/useTariffs'
import { scaleColor } from '@/shared/functions/scaleColor'

const Districts = () => {
  const { data: districts } = useDistricts()
  const { data: tariffs } = useTariffs()

  if (!districts || !tariffs) {
    return null
  }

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
      <GeoJSON
        key={JSON.stringify(d.location)}
        style={{
          color: color,
          fillColor: color,
          fillOpacity: 0.25,
          weight: 3,
          opacity: 0.4
        }}
        data={d.location}
      />
    )
  })
}

export default Districts
