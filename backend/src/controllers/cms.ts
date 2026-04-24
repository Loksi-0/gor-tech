import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import cmsService from '../services/cms.service.js'
import { CmsSchema } from '../validation/index.js'

const cms = createApp()

cms.get('/', async (c) => {
  const response = await cmsService.getLean()

  return c.json(response)
})

cms.get('/:content', validate('param', CmsSchema.ParamsSchema), async (c) => {
  const params = c.req.valid('param') as CmsSchema.Params

  const response = await cmsService.getByParam(params)

  return c.json(response)
})

cms.put(
  '/:content',
  validate('param', CmsSchema.ParamsSchema),
  validate('json', CmsSchema.ChangeContentSchema),
  async (c) => {
    const params = c.req.valid('param') as CmsSchema.Params
    const data = c.req.valid('json')

    const response = await cmsService.changeStringField(params, data)

    return c.json(response)
  }
)

cms.put(
  '/append/:content',
  validate('param', CmsSchema.ParamsSchema),
  validate('json', CmsSchema.ChangeContentSchema),
  async (c) => {
    const params = c.req.valid('param') as CmsSchema.Params
    const data = c.req.valid('json')

    const response = await cmsService.appendArrayField(params, data)

    return c.json(response)
  }
)

cms.put(
  '/remove/:content',
  validate('param', CmsSchema.ParamsSchema),
  validate('json', CmsSchema.ChangeContentSchema),
  async (c) => {
    const params = c.req.valid('param') as CmsSchema.Params
    const data = c.req.valid('json')

    const response = await cmsService.removeArrayField(params, data)

    return c.json(response)
  }
)

cms.put(
  '/hero-image',
  validate('form', CmsSchema.ImageFormSchema),
  async (c) => {
    const data = c.req.valid('form')

    const response = await cmsService.setHeroImage(data)

    return c.json(response)
  }
)

export default cms
