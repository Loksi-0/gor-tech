import type { Context } from 'hono'
import type { Variables } from '../lib/hono.js'
import User from '../models/User.js'
import { HTTPException } from 'hono/http-exception'
import { createMiddleware } from 'hono/factory'

export const passManagerAndAbove = createMiddleware(
  async (c: Context<{ Variables: Variables }>, next) => {
    const payload = c.get('jwtPayload')

    const userId = payload.userId

    const user = await User.findById(userId)

    if (!user) {
      throw new HTTPException(404, {
        message: 'Пользователь, отправляющий запрос, не найден'
      })
    }

    if (user.role === 'user') {
      throw new HTTPException(403, {
        message: 'Данное действие может совершать только менеджер или админ'
      })
    }

    await next()
  }
)

export const passAdmin = createMiddleware(
  async (c: Context<{ Variables: Variables }>, next) => {
    const payload = c.get('jwtPayload')
    const userId = payload.userId

    const user = await User.findById(userId)

    if (!user) {
      throw new HTTPException(404, {
        message: 'Пользователь, отправляющий запрос, не найден'
      })
    }

    if (user.role !== 'admin') {
      throw new HTTPException(403, {
        message: 'Данное действие может совершать только админ'
      })
    }

    await next()
  }
)
