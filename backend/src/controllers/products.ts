import ProductService from '../services/product.service.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import protectMiddleware from '../middlewares/jwt.middleware.js'
import { passManagerAndAbove } from '../middlewares/role.middleware.js'
import { ProductSchema } from '../validation/index.js'
import idParamSchema from '../lib/zod-types/idParamSchema.js'

const products = createApp()

products.get('/', validate('query', ProductSchema.QuerySchema), async (c) => {
  const query = c.req.valid('query')

  const products = await ProductService.getAll(query)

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
  validate('form', ProductSchema.CreateFormSchema),
  async (c) => {
    const data = c.req.valid('form')

    const product = await ProductService.create(data)

    return c.json(product)
  }
)

products.put(
  '/',
  protectMiddleware,
  passManagerAndAbove,
  validate('form', ProductSchema.UpdateFormSchema),
  async (c) => {
    const data = c.req.valid('form')

    const product = await ProductService.update(data)

    return c.json(product)
  }
)

products.delete(
  '/:id',
  protectMiddleware,
  passManagerAndAbove,
  validate('param', idParamSchema),
  async (c) => {
    const { id } = c.req.valid('param')

    const product = await ProductService.delete(id)

    return c.json(product)
  }
)

export default products
