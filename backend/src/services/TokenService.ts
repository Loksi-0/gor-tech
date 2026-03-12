import getEnv from '../helpers/getEnv.js'
import { sign } from 'hono/jwt'
import { HTTPException } from 'hono/http-exception'
import Token from '../models/Token.js'

class TokenService {
  generateTokens = async (userId?: string) => {
    if (!userId) {
      throw new HTTPException(400, { message: 'Параметр userId не указан' })
    }

    const accessToken = await sign(
      { userId, exp: Math.floor(Date.now() / 1000) + 60 * 15 },
      getEnv('ACCESS_SECRET')
    )
    const refreshToken = await sign(
      { userId, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30 },
      getEnv('REFRESH_SECRET')
    )

    return { accessToken, refreshToken }
  }

  saveToken = async (userId?: string, refreshToken?: string) => {
    if (!userId || !refreshToken) {
      throw new HTTPException(400, {
        message: 'Параметр userId или refreshToken не указан'
      })
    }

    const token = await Token.create({ user: userId, refreshToken })

    return token
  }
}

export default new TokenService()
