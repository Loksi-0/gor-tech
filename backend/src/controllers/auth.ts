import AuthService from '../services/auth.service.js'
import {
  setRefreshTokenCookie,
  deleteRefreshTokenCookie
} from '../helpers/refreshTokenCookie.js'
import protectMiddleware from '../middlewares/jwt.middleware.js'
import { createApp } from '../lib/hono.js'
import { validate } from '../lib/validate.js'
import validatePayload from '../middlewares/payload.middleware.js'
import { AuthSchema } from '../validation/index.js'
import parseHeaders from '../lib/parseHeaders.js'
import validateCookies from '../middlewares/cookie.middleware.js'
import rateLimit from '../helpers/rateLimit.js'
import {
  deleteAccessTokenCookie,
  setAccessTokenCookie
} from '../helpers/accessTokenCookie.js'

const auth = createApp()

auth.post(
  '/registration',
  validate('json', AuthSchema.RegistrationSchema),
  parseHeaders,
  rateLimit(1, 5),
  async (c) => {
    const data = c.req.valid('json')
    const device = c.get('device')

    const response = await AuthService.registration(data, device)

    setAccessTokenCookie(c, response.accessToken)
    setRefreshTokenCookie(c, response.refreshToken)

    return c.json(response)
  }
)

auth.post(
  '/login',
  validate('json', AuthSchema.LoginSchema),
  parseHeaders,
  rateLimit(1, 10),
  async (c) => {
    const data = c.req.valid('json')
    const device = c.get('device')

    const response = await AuthService.login(data, device)

    setAccessTokenCookie(c, response.accessToken)
    setRefreshTokenCookie(c, response.refreshToken)

    return c.json(response)
  }
)

auth.get('/me', protectMiddleware, validatePayload, async (c) => {
  const payload = c.get('jwtPayload')
  const userId = payload.userId

  const response = await AuthService.me(userId)

  return c.json(response)
})

auth.post('/refresh', parseHeaders, validateCookies, async (c) => {
  try {
    const refreshToken = c.get('refreshToken')
    const device = c.get('device')

    const response = await AuthService.refresh(refreshToken, device)

    setAccessTokenCookie(c, response.accessToken)
    setRefreshTokenCookie(c, response.refreshToken)

    return c.json(response)
  } catch (e) {
    deleteAccessTokenCookie(c)
    deleteRefreshTokenCookie(c)
    throw e
  }
})

auth.post('/logout-all', protectMiddleware, validatePayload, async (c) => {
  const { userId } = c.get('jwtPayload')

  await AuthService.logoutAll(userId)

  deleteAccessTokenCookie(c)
  deleteRefreshTokenCookie(c)

  return c.text('')
})

auth.post('/logout-one', protectMiddleware, validateCookies, async (c) => {
  const refreshToken = c.get('refreshToken')

  await AuthService.logoutOne(refreshToken)

  deleteAccessTokenCookie(c)
  deleteRefreshTokenCookie(c)

  return c.text('')
})

auth.post(
  '/login-with-code',
  validate('json', AuthSchema.CodeLoginSchema),
  parseHeaders,
  async (c) => {
    const body = c.req.valid('json')
    const device = c.get('device')

    const response = await AuthService.codeLogin(body, device)

    setAccessTokenCookie(c, response.accessToken)
    setRefreshTokenCookie(c, response.refreshToken)

    return c.json(response)
  }
)

auth.put(
  '/change-password',
  protectMiddleware,
  validatePayload,
  validate('json', AuthSchema.ResetPasswordSchema),
  validateCookies,
  rateLimit(30, 1),
  async (c) => {
    const body = c.req.valid('json')
    const { userId } = c.get('jwtPayload')
    const refreshToken = c.get('refreshToken')

    await AuthService.resetPassword(userId, refreshToken, body)

    return c.text('')
  }
)

export default auth
