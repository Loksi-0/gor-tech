import extendApi from '@/shared/functions/extendApi'
import type validation from '@/types/apiData'
import type { apiResponse } from '@/types/apiData'
import type { LatLng } from 'leaflet'

const tariffs = extendApi('/tariffs')
type TariffResponse = apiResponse['Tariff']

export const get = () => {
  return tariffs.get<TariffResponse['get']>('')
}

export const getByLocation = (position: LatLng) => {
  return tariffs.get<TariffResponse['getByLocation']>(
    `/location?lng=${String(position.lng)}&lat=${String(position.lat)}`
  )
}

export const update = (data: validation.TariffSchema.Update) => {
  return tariffs.put<TariffResponse['update']>('', data)
}
