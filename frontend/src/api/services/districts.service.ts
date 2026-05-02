import extendApi from '@/shared/functions/extendApi'
import type { apiResponse } from '@/types/apiData'

const districts = extendApi('/districts')
type DistrictResponse = apiResponse['District']

export const get = () => {
  return districts.get<DistrictResponse['get']>('')
}
