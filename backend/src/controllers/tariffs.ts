import protectMiddleware from '../middlewares/jwt.middleware.js'
import { passManagerAndAbove } from '../middlewares/role.middleware.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import TariffService from '../services/tariff.service.js'
import { TariffSchema } from '../validation/index.js'

const tariffs = createApp()

tariffs.put(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', TariffSchema.UpdateSchema),
  async (c) => {
    const data = c.req.valid('json')

    const response = await TariffService.update(data)

    return c.json(response)
  }
)

export default tariffs
