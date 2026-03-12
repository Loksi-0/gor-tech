import type { Context } from 'hono'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import getEnv from './getEnv.js'

export const setRefreshTokenCookie = (c: Context, token: string) => {
  setCookie(c, 'refresh', token, {
    httpOnly: true,
    secure: getEnv('NODE_ENV') === 'production',
    sameSite: 'Strict',
    maxAge: 60 * 60 * 24 * 30
  })
}

export const getRefreshTokenCookie = (c: Context) => {
  return getCookie(c, 'refresh')
}

export const deleteRefreshTokenCookie = (c: Context) => {
  deleteCookie(c, 'refresh')
}
