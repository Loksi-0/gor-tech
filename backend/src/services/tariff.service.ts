import { HTTPException } from 'hono/http-exception'
import Tariff from '../models/Tariff.js'
import type { TariffSchema } from '../validation/index.js'

class TariffService {
  update = async (data: TariffSchema.Update) => {
    const { tariffId, updates } = data

    const tariff = await Tariff.findByIdAndUpdate(tariffId, updates, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!tariff) {
      throw new HTTPException(404, { message: 'Тариф не найден' })
    }

    return tariff
  }
}

export default new TariffService()
