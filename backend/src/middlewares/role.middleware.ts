import type { Context } from 'hono'
import type { Variables } from '../lib/hono.js'
import { createMiddleware } from 'hono/factory'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'

export const passManagerAndAbove = createMiddleware(
  async (c: Context<{ Variables: Variables }>, next) => {
    const { role } = c.get('jwtPayload')

    if (role === 'user') {
      return apiError(
        ERROR_CODES.ACCESS.USER_DENIED,
        'Данное действие может совершать только менеджер или админ'
      )
    }

    await next()
  }
)

export const passAdmin = createMiddleware(
  async (c: Context<{ Variables: Variables }>, next) => {
    const { role } = c.get('jwtPayload')

    if (role !== 'admin') {
      return apiError(
        ERROR_CODES.ACCESS.ADMIN_ONLY,
        'Данное действие может совершать только админ'
      )
    }

    await next()
  }
)
