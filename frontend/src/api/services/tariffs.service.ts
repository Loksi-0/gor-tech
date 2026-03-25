import extendApi from '@/shared/functions/extendApi'
import type validation from '@/types/apiData'
import type { apiResponse } from '@/types/apiData'

const tariffs = extendApi('/tariffs')
type TariffResponse = apiResponse['Tariff']

export const update = (data: validation.TariffSchema.Update) => {
  return tariffs.put<TariffResponse['update']>('/', data)
}
