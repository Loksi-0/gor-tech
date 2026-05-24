import protectMiddleware from '../middlewares/jwt.middleware.js'
import {
  passAdmin,
  passManagerAndAbove
} from '../middlewares/role.middleware.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import validatePayload from '../middlewares/payload.middleware.js'
import idParamSchema from '../lib/zod-types/idParamSchema.js'
import UserService from '../services/user.service.js'
import { UserSchema } from '../validation/index.js'

const users = createApp()

users.get('/', protectMiddleware, passManagerAndAbove, async (c) => {
  const response = await UserService.getAll()

  return c.json(response)
})

users.get('/managers', protectMiddleware, passManagerAndAbove, async (c) => {
  const response = await UserService.getManagers()

  return c.json(response)
})

users.get('/users', protectMiddleware, passManagerAndAbove, async (c) => {
  const response = await UserService.getUsers()

  return c.json(response)
})

users.get(
  '/:id',
  protectMiddleware,
  passManagerAndAbove,
  validate('param', idParamSchema),
  async (c) => {
    const { id } = c.req.valid('param')

    const response = await UserService.getOne(id)

    return c.json(response)
  }
)

users.put(
  '/update',
  protectMiddleware,
  validatePayload,
  validate('json', UserSchema.UpdateSchema),
  async (c) => {
    const payload = c.get('jwtPayload')
    const userId = payload.userId
    const data = c.req.valid('json')

    const response = await UserService.update(userId, data)

    return c.json(response)
  }
)

users.put(
  '/update-role',
  protectMiddleware,
  passAdmin,
  validate('json', UserSchema.UpdateRoleSchema),
  async (c) => {
    const data = c.req.valid('json')

    const response = await UserService.updateRole(data)

    return c.json(response)
  }
)

users.delete(
  '/:id',
  protectMiddleware,
  passManagerAndAbove,
  validatePayload,
  validate('param', idParamSchema),
  async (c) => {
    const { id } = c.req.valid('param')
    const { role } = c.get('jwtPayload')

    const response = await UserService.delete(role, id)

    return c.json(response)
  }
)

export default users
