import { HTTPException } from 'hono/http-exception'
import User from '../models/User.js'
import getEnv from '../helpers/getEnv.js'
import bcrypt from 'bcryptjs'
import UserDto from '../dtos/userDto.js'
import TokenService from './token.service.js'
import { verify } from 'hono/jwt'
import type { Variables } from '../lib/hono.js'
import Token from '../models/Token.js'
import type { AuthSchema } from '../validation/index.js'

class AuthService {
  registration = async (data: AuthSchema.Registration) => {
    const { type, name, email, phone, password, inn } = data

    const candidate = await User.findOne({ email })

    if (candidate) {
      throw new HTTPException(409, {
        message: 'Данный email уже зарегистрирован'
      })
    }

    const SALT_ROUNDS = Number(getEnv('BCRYPT_SALT_ROUNDS')) | 12
    const hashPassword = await bcrypt.hash(password, SALT_ROUNDS)

    const user = await User.create({
      type,
      name,
      email,
      phone,
      password: hashPassword,
      inn: inn ? inn : null
    })

    const userDto = new UserDto(user)
    const tokens = await TokenService.generateTokens(
      user._id.toString(),
      user.role
    )
    await TokenService.saveToken(user._id.toString(), tokens.refreshToken)

    return { user: userDto, ...tokens }
  }

  login = async (data: AuthSchema.Login) => {
    const { email, password } = data

    const user = await User.findOne({ email })

    if (!user) {
      throw new HTTPException(404, {
        message: 'Пользователь с таким email не найден'
      })
    }

    const ArePassesEqual = await bcrypt.compare(password, user.password)

    if (!ArePassesEqual) {
      throw new HTTPException(400, { message: 'Неверный пароль' })
    }

    const userDto = new UserDto(user)
    const tokens = await TokenService.generateTokens(
      user._id.toString(),
      user.role
    )
    await TokenService.saveToken(user._id.toString(), tokens.refreshToken)

    return { user: userDto, ...tokens }
  }

  me = async (id: string) => {
    const user = await User.findById(id)

    if (!user) {
      throw new HTTPException(404, { message: 'Пользователь не найден' })
    }

    const userDto = new UserDto(user)

    return userDto
  }

  refresh = async (refreshToken?: string) => {
    if (!refreshToken) {
      throw new HTTPException(401, { message: 'Сессия истекла' })
    }

    const payload = (await verify(
      refreshToken,
      getEnv('REFRESH_SECRET'),
      'HS256'
    )) as Variables['jwtPayload']

    const user = await User.findById(payload.userId)

    if (!user) {
      throw new HTTPException(404, { message: 'Пользователь не найден' })
    }

    const tokens = await TokenService.generateTokens(payload.userId, user.role)
    await TokenService.saveToken(payload.userId, tokens.refreshToken)

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken
    }
  }

  logout = async (userId: string) => {
    await Token.deleteMany({ user: userId })
  }
}

export default new AuthService()
