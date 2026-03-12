import { Hono } from 'hono'

export type Variables = {
  jwtPayload: {
    userId: string
  }
}

export const createApp = () => {
  return new Hono<{ Variables: Variables }>()
}
