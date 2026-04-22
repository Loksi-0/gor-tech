import { createMiddleware } from 'hono/factory'
import type { Variables } from '../lib/hono.js'
import { getRefreshTokenCookie } from '../helpers/refreshTokenCookie.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'
import apiError from '../helpers/apiError.js'
import { deleteAccessTokenCookie } from '../helpers/accessTokenCookie.js'

type Env = {
  Variables: Variables & { refreshToken: string }
}

const validateCookies = createMiddleware<Env>(async (c, next) => {
  const refreshToken = getRefreshTokenCookie(c)

  if (!refreshToken) {
    deleteAccessTokenCookie(c)
    return apiError(ERROR_CODES.SESSION.EXPIRED, 'Сессия истекла')
  }

  c.set('refreshToken', refreshToken)

  await next()
})

export default validateCookies
