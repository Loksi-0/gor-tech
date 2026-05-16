import protectMiddleware from '../middlewares/jwt.middleware.js'
import {
  passAdmin,
  passManagerAndAbove
} from '../middlewares/role.middleware.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import validatePayload from '../middlewares/payload.middleware.js'
import idParamSchema from '../lib/zod-types/idParamSchema.js'
import OrderService from '../services/order.service.js'
import { OrderSchema } from '../validation/index.js'
import rateLimit from '../helpers/rateLimit.js'

const orders = createApp()

orders.get('/', protectMiddleware, validatePayload, async (c) => {
  const { userId } = c.get('jwtPayload')

  const response = await OrderService.getAllByUser(userId)

  return c.json(response)
})

orders.get(
  '/:id',
  validate('param', idParamSchema),
  protectMiddleware,
  validatePayload,
  async (c) => {
    const { userId } = c.get('jwtPayload')
    const { id } = c.req.valid('param')

    const response = await OrderService.getOneByUser(userId, id)

    return c.json(response)
  }
)

orders.get('/protected/', protectMiddleware, passManagerAndAbove, async (c) => {
  const response = await OrderService.getAll()

  return c.json(response)
})

orders.get(
  '/protected/active',
  protectMiddleware,
  passManagerAndAbove,
  async (c) => {
    const response = await OrderService.getActive()

    return c.json(response)
  }
)

orders.get(
  '/protected/:id',
  validate('param', idParamSchema),
  protectMiddleware,
  passManagerAndAbove,
  async (c) => {
    const { id } = c.req.valid('param')

    const response = await OrderService.getOne(id)

    return c.json(response)
  }
)

orders.post(
  '/',
  protectMiddleware,
  validate('json', OrderSchema.CreateSchema),
  validatePayload,
  rateLimit(1, 2),
  async (c) => {
    const { userId } = c.get('jwtPayload')
    const data = c.req.valid('json')

    const response = await OrderService.create(userId, data)

    return c.json(response)
  }
)

orders.put(
  '/confirm',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', OrderSchema.ConfirmSchema),
  validatePayload,
  async (c) => {
    const { userId } = c.get('jwtPayload')
    const data = c.req.valid('json')

    const response = await OrderService.confirm(userId, data)

    return c.json(response)
  }
)

orders.put(
  '/cancel',
  protectMiddleware,
  validate('json', OrderSchema.CancelSchema),
  validatePayload,
  async (c) => {
    const payload = c.get('jwtPayload')
    const data = c.req.valid('json')

    const response = await OrderService.cancel(payload, data)

    return c.json(response)
  }
)

orders.put(
  '/finish',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', OrderSchema.CancelSchema),
  validatePayload,
  async (c) => {
    const payload = c.get('jwtPayload')
    const data = c.req.valid('json')

    const response = await OrderService.finish(payload, data)

    return c.json(response)
  }
)

orders.put(
  '/change',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', OrderSchema.ChangeSchema),
  async (c) => {
    const data = c.req.valid('json')

    const response = await OrderService.change(data)

    return c.json(response)
  }
)

orders.put(
  '/change-status',
  protectMiddleware,
  passManagerAndAbove,
  validate('json', OrderSchema.ChangeStatusSchema),
  validatePayload,
  async (c) => {
    const payload = c.get('jwtPayload')
    const data = c.req.valid('json')

    const response = await OrderService.changeStatus(payload, data)

    return c.json(response)
  }
)

orders.put(
  '/cange-manager',
  protectMiddleware,
  passAdmin,
  validate('json', OrderSchema.ChangeManagerSchema),
  async (c) => {
    const data = c.req.valid('json')

    const response = await OrderService.changeManager(data)

    return c.json(response)
  }
)

orders.put(
  '/set-document',
  protectMiddleware,
  passManagerAndAbove,
  validate('form', OrderSchema.SetDocumentSchema),
  async (c) => {
    const data = c.req.valid('form')

    const fileName = await OrderService.setDocument(data)

    return c.json({ message: `Файл ${fileName} успешно загружен` })
  }
)

export default orders
