import rateLimit from '../helpers/rateLimit.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import idParamSchema from '../lib/zod-types/idParamSchema.js'
import protectMiddleware from '../middlewares/jwt.middleware.js'
import { passManagerAndAbove } from '../middlewares/role.middleware.js'
import callService from '../services/call.service.js'
import { CallSchema } from '../validation/index.js'

const calls = createApp()

calls.get('/', protectMiddleware, passManagerAndAbove, async (c) => {
  const calls = await callService.getAll()

  return c.json(calls)
})

calls.get('/active', protectMiddleware, passManagerAndAbove, async (c) => {
  const calls = await callService.getActive()

  return c.json(calls)
})

calls.get(
  '/:id',
  protectMiddleware,
  passManagerAndAbove,
  validate('param', idParamSchema),
  async (c) => {
    const { id } = c.req.valid('param')

    const call = await callService.getOne(id)

    return c.json(call)
  }
)

calls.post(
  '/',
  rateLimit(1, 2),
  validate('json', CallSchema.CreateSchema),
  async (c) => {
    const data = c.req.valid('json')

    const response = await callService.create(data)

    return c.json(response)
  }
)

calls.put('/', validate('json', CallSchema.SetIsDoneSchema), async (c) => {
  const data = c.req.valid('json')

  const response = await callService.setIsDone(data)

  return c.json(response)
})

export default calls
