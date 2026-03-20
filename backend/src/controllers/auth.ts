import AuthService from '../services/auth.service.js'
import {
  getRefreshTokenCookie,
  setRefreshTokenCookie,
  deleteRefreshTokenCookie
} from '../helpers/refreshTokenCookie.js'
import protectMiddleware from '../helpers/protectMiddleware.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import validatePayload from '../lib/validatePayload.js'
import { AuthSchema } from '../validation/index.js'

const auth = createApp()

auth.post(
  '/registration',
  validate('json', AuthSchema.RegistrationSchema),
  async (c) => {
    const data = c.req.valid('json')

    const response = await AuthService.registration(data)

    setRefreshTokenCookie(c, response.refreshToken)

    return c.json(response)
  }
)

auth.post('/login', validate('json', AuthSchema.LoginSchema), async (c) => {
  const data = c.req.valid('json')

  const response = await AuthService.login(data)

  setRefreshTokenCookie(c, response.refreshToken)

  return c.json(response)
})

auth.get('/me', protectMiddleware, validatePayload, async (c) => {
  const payload = c.get('jwtPayload')
  const userId = payload.userId

  const response = await AuthService.me(userId)

  return c.json(response)
})

auth.post('/refresh', async (c) => {
  const refreshToken = getRefreshTokenCookie(c)

  const response = await AuthService.refresh(refreshToken)

  return c.json(response)
})

auth.post('/logout', protectMiddleware, validatePayload, async (c) => {
  const payload = c.get('jwtPayload')
  const userId = payload.userId

  await AuthService.logout(userId)
  deleteRefreshTokenCookie(c)

  return c.text('')
})

// auth.put(
//   '/update',
//   protectMiddleware,
//   validatePayload,
//   validate('json', AuthSchema.UpdateSchema),
//   async (c) => {
//     const payload = c.get('jwtPayload')
//     const userId = payload.userId
//     const data = c.req.valid('json')

//     const response = await AuthService.update(userId, data)

//     return c.json(response)
//   }
// )

// auth.put(
//   '/update-role',
//   protectMiddleware,
//   passAdmin,
//   validate('json', AuthSchema.UpdateRoleSchema),
//   async (c) => {
//     const data = c.req.valid('json')

//     const response = await AuthService.updateRole(data)

//     return c.json(response)
//   }
// )

// auth.delete(
//   '/delete',
//   protectMiddleware,
//   passManagerAndAbove,
//   validatePayload,
//   validate('json', AuthSchema.DeleteSchema),
//   async (c) => {
//     const data = c.req.valid('json')
//     const payload = c.get('jwtPayload')
//     const issuerId = payload.userId

//     const response = await AuthService.delete(issuerId, data)

//     return c.json(response)
//   }
// )

export default auth
