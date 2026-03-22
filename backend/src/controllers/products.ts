import ProductService from '../services/product.service.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import protectMiddleware from '../middlewares/jwt.middleware.js'
import { passManagerAndAbove } from '../middlewares/role.middleware.js'
import { ProductSchema } from '../validation/index.js'
import idParamSchema from '../lib/zod-types/idParamSchema.js'

const products = createApp()

products.get('/', async (c) => {
  const products = await ProductService.getAll()

  return c.json(products)
})

products.get('/:id', validate('param', idParamSchema), async (c) => {
  const { id } = c.req.valid('param')

  const product = await ProductService.getOne(id)

  return c.json(product)
})

products.post(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', ProductSchema.CreateSchema),
  async (c) => {
    const data = c.req.valid('json')

    const product = await ProductService.create(data)

    return c.json(product)
  }
)

products.put(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', ProductSchema.UpdateSchema),
  async (c) => {
    const data = c.req.valid('json')

    const product = await ProductService.update(data)

    return c.json(product)
  }
)

products.delete(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', ProductSchema.DeleteSchema),
  async (c) => {
    const data = c.req.valid('json')

    const product = await ProductService.delete(data)

    return c.json(product)
  }
)

export default products
