import TestimonialService from '../services/testimonial.service.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import protectMiddleware from '../middlewares/jwt.middleware.js'
import { TestimonialSchema } from '../validation/index.js'
import idParamSchema from '../lib/zod-types/idParamSchema.js'
import rateLimit from '../helpers/rateLimit.js'

const testimonials = createApp()

testimonials.get('/', async (c) => {
  const testimonials = await TestimonialService.getAll()

  return c.json(testimonials)
})

testimonials.get('/:id', validate('param', idParamSchema), async (c) => {
  const { id } = c.req.valid('param')

  const testimonials = await TestimonialService.getOne(id)

  return c.json(testimonials)
})

testimonials.post(
  '/',
  protectMiddleware,
  validate('json', TestimonialSchema.CreateSchema),
  rateLimit(1, 1),
  async (c) => {
    const data = c.req.valid('json')

    const testimonials = await TestimonialService.create(data)

    return c.json(testimonials)
  }
)

export default testimonials
