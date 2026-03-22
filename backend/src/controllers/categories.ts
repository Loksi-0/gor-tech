import CategoryService from '../services/category.service.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import protectMiddleware from '../middlewares/jwt.middleware.js'
import { passManagerAndAbove } from '../middlewares/role.middleware.js'
import { CategorySchema } from '../validation/index.js'
import idParamSchema from '../lib/zod-types/idParamSchema.js'

const categories = createApp()

categories.get('/', async (c) => {
  const categories = await CategoryService.getAll()

  return c.json(categories)
})

categories.get('/:id', validate('param', idParamSchema), async (c) => {
  const { id } = c.req.valid('param')

  const category = await CategoryService.getOne(id)

  return c.json(category)
})

categories.post(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', CategorySchema.CreateSchema),
  async (c) => {
    const data = c.req.valid('json')

    const category = await CategoryService.create(data)

    return c.json(category)
  }
)

categories.put(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', CategorySchema.UpdateSchema),
  async (c) => {
    const data = c.req.valid('json')

    const category = await CategoryService.update(data)

    return c.json(category)
  }
)

categories.delete(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', CategorySchema.DeleteSchema),
  async (c) => {
    const data = c.req.valid('json')

    const category = await CategoryService.delete(data)

    return c.json(category)
  }
)

export default categories
