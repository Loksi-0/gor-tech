import TestimonialsService from '../../services/TestimonialsService.js'
import { createApp } from '../../lib/hono.js'

const testimonials = createApp()

testimonials.get('/', async (c) => {
  const testimonials = await TestimonialsService.getAll()

  return c.json(testimonials)
})

testimonials.get('/:id', async (c) => {
  const id = c.req.param('id')

  const testimonials = await TestimonialsService.getOne(id)

  return c.json(testimonials)
})

testimonials.post('/', async (c) => {
  const { name, content }: { name: string; content: string } =
    await c.req.json()

  const testimonials = await TestimonialsService.create(name, content)

  return c.json(testimonials)
})

export default testimonials
