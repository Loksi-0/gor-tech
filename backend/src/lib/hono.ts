import { Hono } from 'hono'
import type { JwtPayload } from '../../shared/jwtPayload.js'

export type Variables = {
  jwtPayload: JwtPayload
}

export const createApp = () => {
  return new Hono<{ Variables: Variables }>()
}
