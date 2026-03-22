import type { Context } from 'hono'
import { createMiddleware } from 'hono/factory'
import type { Variables } from '../lib/hono.js'
import jwtPayloadSchema from '../lib/zod-types/jwtPayloadSchema.js'
import z from 'zod'

const validatePayload = createMiddleware(
  async (c: Context<{ Variables: Variables }>, next) => {
    const payload = c.get('jwtPayload')

    const result = jwtPayloadSchema.safeParse(payload)

    if (!result.success) {
      return c.json(
        {
          success: false,
          message: 'Невалидный токен',
          details: z.flattenError(result.error).fieldErrors
        },
        400
      )
    }

    await next()
  }
)

export default validatePayload
