import AuthService from '../../services/AuthService.js'
import type { ChangeRole, Delete, Login, Registration } from './auth.types.js'
import {
  getRefreshTokenCookie,
  setRefreshTokenCookie,
  deleteRefreshTokenCookie
} from '../../helpers/refreshTokenCookie.js'
import protectMiddleware from '../../helpers/protectMiddleware.js'
import { createApp } from '../../lib/hono.js'
import type { UserDocument } from '../../models/User.js'
import { passAdmin, passManagerAndAbove } from '../../helpers/roleProtector.js'

const auth = createApp()

auth.post('/registration', async (c) => {
  const { type, name, email, phone, password, inn }: Registration =
    await c.req.json()

  const response = await AuthService.registration(
    type,
    name,
    email,
    phone,
    password,
    inn
  )

  setRefreshTokenCookie(c, response.refreshToken)

  return c.json(response)
})

auth.post('/login', async (c) => {
  const { email, password }: Login = await c.req.json()

  const response = await AuthService.login(email, password)

  setRefreshTokenCookie(c, response.refreshToken)

  return c.json(response)
})

auth.get('/me', protectMiddleware, async (c) => {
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

auth.post('/logout', protectMiddleware, async (c) => {
  const payload = c.get('jwtPayload')
  const userId = payload.userId

  await AuthService.logout(userId)
  deleteRefreshTokenCookie(c)

  return c.text('')
})

auth.put('/change', protectMiddleware, async (c) => {
  const payload = c.get('jwtPayload')
  const userId = payload.userId
  const updates: UserDocument = await c.req.json()

  const response = await AuthService.change(userId, updates)

  return c.json(response)
})

auth.put('/change-role', protectMiddleware, passAdmin, async (c) => {
  const body: ChangeRole = await c.req.json()
  const { email, userId, newRole } = body

  const response = await AuthService.changeRole(email, userId, newRole)

  return c.json(response)
})

auth.delete('/delete', protectMiddleware, passManagerAndAbove, async (c) => {
  const body: Delete = await c.req.json()
  const payload = c.get('jwtPayload')
  const issuerId = payload.userId

  const response = await AuthService.delete(issuerId, body)

  return c.json(response)
})

export default auth
