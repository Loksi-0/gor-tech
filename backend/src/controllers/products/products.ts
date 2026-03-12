import ProductsService from '../../services/ProductsService.js'
import type {
  CreateProduct,
  DeleteProduct,
  UpdateProduct
} from './products.types.js'
import { createApp } from '../../lib/hono.js'

const products = createApp()

products.get('/', async (c) => {
  const products = await ProductsService.getAll()

  return c.json(products)
})

products.get('/:id', async (c) => {
  const id = c.req.param('id')

  const product = await ProductsService.getOne(id)

  return c.json(product)
})

products.post('/', async (c) => {
  const { name, category, value, specs, amount }: CreateProduct =
    await c.req.json()

  const product = await ProductsService.create(
    name,
    category,
    value,
    specs,
    amount
  )

  return c.json(product)
})

products.put('/', async (c) => {
  const { id, updates }: UpdateProduct = await c.req.json()

  const product = await ProductsService.update(id, updates)

  return c.json(product)
})

products.delete('/', async (c) => {
  const { id }: DeleteProduct = await c.req.json()

  const product = await ProductsService.delete(id)

  return c.json(product)
})

export default products
