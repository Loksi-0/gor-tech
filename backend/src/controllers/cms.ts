import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import protectMiddleware from '../middlewares/jwt.middleware.js'
import { passManagerAndAbove } from '../middlewares/role.middleware.js'
import CmsService from '../services/cms.service.js'
import { CmsSchema } from '../validation/index.js'

const cms = createApp()

cms.get('/', async (c) => {
  const response = await CmsService.get()

  return c.json(response)
})

cms.get('/:content', validate('param', CmsSchema.ParamsSchema), async (c) => {
  const params = c.req.valid('param') as CmsSchema.Params

  const response = await CmsService.getByParam(params)

  return c.json(response)
})

cms.put(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('form', CmsSchema.UpdateSchema),
  async (c) => {
    const data = c.req.valid('form')

    const response = await CmsService.update(data)

    return c.json(response)
  }
)

export default cms
