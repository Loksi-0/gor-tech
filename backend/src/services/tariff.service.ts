import Tariff from '../models/Tariff.js'
import type { TariffSchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'
import TariffDto from '../dtos/tariffDto.js'
import District from '../models/District.js'

class TariffService {
  get = async () => {
    const tariffs = await Tariff.find()

    const tariffsDto = tariffs.map((t) => new TariffDto(t))

    return tariffsDto
  }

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

  getByLocation = async (location: { lat: number; lng: number }) => {
    const districtId = await District.findOne({
      location: {
        $geoIntersects: {
          $geometry: {
            type: 'Point',
            coordinates: [location.lng, location.lat]
          }
        }
      }
    })
      .select('_id')
      .lean()

    if (!districtId) {
      return apiError(
        ERROR_CODES.ORDER.UNSUPPORTED_AREA,
        'Мы пока что не работаем в этом регионе'
      )
    }

    const tariff = await Tariff.findOne({ districtId }).lean()

    if (!tariff) {
      return apiError(
        ERROR_CODES.ORDER.TARIFF_NOT_FOUND,
        'Не удалось найти тариф для этого района'
      )
    }

    const tariffDto = new TariffDto(tariff)

    return tariffDto
  }
}

export default new TariffService()
