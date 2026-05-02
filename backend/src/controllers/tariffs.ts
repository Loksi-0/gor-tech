import protectMiddleware from '../middlewares/jwt.middleware.js'
import { passManagerAndAbove } from '../middlewares/role.middleware.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import TariffService from '../services/tariff.service.js'
import { TariffSchema } from '../validation/index.js'
import rateLimit from '../helpers/rateLimit.js'

const tariffs = createApp()

tariffs.get('/', rateLimit(1, 10), async (c) => {
  const tariffs = await TariffService.get()

  return c.json(tariffs)
})

tariffs.get(
  '/location',
  validate('query', TariffSchema.GetByLocationSchema),
  rateLimit(1, 60),
  async (c) => {
    const query = c.req.valid('query')

    const response = await TariffService.getByLocation(query)

    return c.json(response)
  }
)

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
