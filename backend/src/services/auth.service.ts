import User from '../models/User.js'
import getEnv from '../helpers/getEnv.js'
import bcrypt from 'bcryptjs'
import UserDto from '../dtos/userDto.js'
import TokenService from './token.service.js'
import { verify } from 'hono/jwt'
import type { Variables } from '../lib/hono.js'
import type { AuthSchema } from '../validation/index.js'
import VerificationCode from '../models/VerificationCode.js'
import type { Headers } from '../lib/zod-types/headersSchema.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'

class AuthService {
  registration = async (data: AuthSchema.Registration, device: Headers) => {
    const { type, name, email, phone, password, inn, code } = data

    const codeFromDB = await VerificationCode.findOne({ email, code })

    if (!codeFromDB) {
      return apiError(ERROR_CODES.AUTH.CODE_INVALID, 'Код не совпадает')
    }
    await VerificationCode.deleteOne({ code })

    const candidate = await User.findOne({ email })

    if (candidate) {
      return apiError(
        ERROR_CODES.AUTH.ALREADY_EXISTS,
        'Аккаунт на эту почту уже зарегистрирован'
      )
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
    await TokenService.saveToken(
      user._id.toString(),
      tokens.refreshToken,
      device
    )

    return { user: userDto, ...tokens }
  }

  login = async (data: AuthSchema.Login, device: Headers) => {
    const { email, password } = data

    const user = await User.findOne({ email })

    if (!user) {
      return apiError(ERROR_CODES.USER.NOT_FOUND, 'Пользователь не найден')
    }

    const ArePassesEqual = await bcrypt.compare(password, user.password)

    if (!ArePassesEqual) {
      return apiError(ERROR_CODES.AUTH.WRONG_PASSWORD, 'Неверный пароль')
    }

    const userDto = new UserDto(user)
    const tokens = await TokenService.generateTokens(
      user._id.toString(),
      user.role
    )
    await TokenService.saveToken(
      user._id.toString(),
      tokens.refreshToken,
      device
    )

    return { user: userDto, ...tokens }
  }

  me = async (id: string) => {
    const user = await User.findById(id)

    if (!user) {
      return apiError(ERROR_CODES.USER.NOT_FOUND, 'Пользователь не найден')
    }

    const userDto = new UserDto(user)

    return userDto
  }

  refresh = async (refreshToken: string, device: Headers) => {
    const payload = (await verify(
      refreshToken,
      getEnv('REFRESH_SECRET'),
      'HS256'
    )) as Variables['jwtPayload']

    const user = await User.findById(payload.userId)

    if (!user) {
      return apiError(ERROR_CODES.USER.NOT_FOUND, 'Пользователь не найден')
    }

    await TokenService.findSession(refreshToken, device.fingerprint)

    const tokens = await TokenService.generateTokens(payload.userId, user.role)
    await TokenService.saveToken(payload.userId, tokens.refreshToken, device)

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken
    }
  }

  logoutAll = async (userId: string) => {
    await TokenService.removeAllUserTokens(userId)
  }

  logoutOne = async (refreshToken: string) => {
    await TokenService.removeToken(refreshToken)
  }

  codeLogin = async (data: AuthSchema.CodeLogin, device: Headers) => {
    const { email, code } = data

    const codeFromDB = await VerificationCode.findOne({ email, code })

    if (!codeFromDB) {
      return apiError(ERROR_CODES.AUTH.CODE_INVALID, 'Неверный код')
    }
    await VerificationCode.deleteOne({ email, code })

    const user = await User.findOne({ email })

    if (!user) {
      return apiError(
        ERROR_CODES.USER.NOT_FOUND,
        'Пользователь с этим email не найден'
      )
    }

    const userDto = new UserDto(user)
    const tokens = await TokenService.generateTokens(
      user._id.toString(),
      user.role
    )
    await TokenService.saveToken(
      user._id.toString(),
      tokens.refreshToken,
      device
    )

    return { user: userDto, ...tokens }
  }

  resetPassword = async (
    userId: string,
    refreshToken: string,
    data: AuthSchema.ResetPassword
  ) => {
    const { password } = data

    const SALT_ROUNDS = Number(getEnv('BCRYPT_SALT_ROUNDS')) | 12
    const hashPassword = await bcrypt.hash(password, SALT_ROUNDS)

    const user = await User.findByIdAndUpdate(
      userId,
      {
        password: hashPassword
      },
      { new: true, runValidators: true }
    )

    if (!user) {
      return apiError(ERROR_CODES.USER.NOT_FOUND, 'Пользователь не найден')
    }

    await TokenService.removeAllExceptCurrent(refreshToken, userId)
  }
}

export default new AuthService()
