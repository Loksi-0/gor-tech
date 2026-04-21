import getEnv from '../helpers/getEnv.js'
import { sign } from 'hono/jwt'
import Token from '../models/Token.js'
import type { UserDocument } from '../models/User.js'
import type { Headers } from '../lib/zod-types/headersSchema.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'

class TokenService {
  generateTokens = async (userId: string, role: UserDocument['role']) => {
    const accessToken = await sign(
      { userId, role, exp: Math.floor(Date.now() / 1000) + 60 * 15 },
      getEnv('ACCESS_SECRET')
    )
    const refreshToken = await sign(
      { userId, role, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30 },
      getEnv('REFRESH_SECRET')
    )

    return { accessToken, refreshToken }
  }

  saveToken = async (userId: string, refreshToken: string, device: Headers) => {
    const token = await Token.findOneAndUpdate(
      { userId, fingerprint: device.fingerprint },
      {
        userId,
        refreshToken,
        ...device
      },
      { upsert: true, returnDocument: 'after' }
    ).lean()

    return token
  }

  removeToken = async (refreshToken: string) => {
    await Token.deleteOne({ refreshToken }).lean()
  }

  removeAllUserTokens = async (userId: string) => {
    await Token.deleteMany({ userId }).lean()
  }

  removeAllExceptCurrent = async (userId: string, refreshToken: string) => {
    await Token.deleteMany({ userId, refreshToken: { $ne: refreshToken } })
  }

  findSession = async (refreshToken: string, fingerprint: string) => {
    const token = await Token.findOne({ refreshToken, fingerprint }).lean()

    if (!token) {
      return apiError(ERROR_CODES.SESSION.EXPIRED, 'Сессия истекла')
    }

    return token
  }
}

export default new TokenService()
