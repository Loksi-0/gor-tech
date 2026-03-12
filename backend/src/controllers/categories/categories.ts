import CategoriesService from '../../services/CategoriesService.js'
import type { Id, Name, UpdateName } from './categories.types.js'
import { createApp } from '../../lib/hono.js'

const categories = createApp()

categories.get('/', async (c) => {
  const categories = await CategoriesService.getAll()

  return c.json(categories)
})

categories.get('/:id', async (c) => {
  const id = c.req.param('id')

  const category = await CategoriesService.getOne(id)

  return c.json(category)
})

categories.post('/', async (c) => {
  const { name }: Name = await c.req.json()

  const category = await CategoriesService.create(name)

  return c.json(category)
})

categories.put('/', async (c) => {
  const { id, newName }: UpdateName = await c.req.json()

  const category = await CategoriesService.update(id, newName)

  return c.json(category)
})

categories.delete('/', async (c) => {
  const { id }: Id = await c.req.json()

  const category = await CategoriesService.delete(id)

  return c.json(category)
})

export default categories
