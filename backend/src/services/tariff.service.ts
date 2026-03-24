import Tariff from '../models/Tariff.js'
import type { TariffSchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'
import TariffDto from '../dtos/tariffDto.js'

class TariffService {
  update = async (data: TariffSchema.Update) => {
    const { tariffId, updates } = data

    const tariff = await Tariff.findByIdAndUpdate(tariffId, updates, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!tariff) {
      return apiError(ERROR_CODES.TARIFF.NOT_FOUND, 'Тариф не найден')
    }

    const tariffDto = new TariffDto(tariff)

    return tariffDto
  }
}

export default new TariffService()
