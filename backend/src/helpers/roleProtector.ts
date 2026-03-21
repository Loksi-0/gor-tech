import type { Context } from 'hono'
import type { Variables } from '../lib/hono.js'
import { HTTPException } from 'hono/http-exception'
import { createMiddleware } from 'hono/factory'

export const passManagerAndAbove = createMiddleware(
  async (c: Context<{ Variables: Variables }>, next) => {
    const { role } = c.get('jwtPayload')

    if (role === 'user') {
      throw new HTTPException(403, {
        message: 'Данное действие может совершать только менеджер или админ'
      })
    }

    await next()
  }
)

export const passAdmin = createMiddleware(
  async (c: Context<{ Variables: Variables }>, next) => {
    const { role } = c.get('jwtPayload')

    if (role !== 'admin') {
      throw new HTTPException(403, {
        message: 'Данное действие может совершать только админ'
      })
    }

    await next()
  }
)
