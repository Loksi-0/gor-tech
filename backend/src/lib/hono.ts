import { Hono } from 'hono'
import type { UserDocument } from '../models/User.js'

export type Variables = {
  jwtPayload: {
    userId: string
    role: UserDocument['role']
  }
}

export const createApp = () => {
  return new Hono<{ Variables: Variables }>()
}
