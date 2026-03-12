import { HTTPException } from 'hono/http-exception'
import User, { type UserDocument } from '../models/User.js'
import getEnv from '../helpers/getEnv.js'
import bcrypt from 'bcryptjs'
import UserDto from '../dtos/userDto.js'
import TokenService from './TokenService.js'
import { verify } from 'hono/jwt'
import type { Variables } from '../lib/hono.js'
import Token from '../models/Token.js'
import UserUpdatesDto from '../dtos/userUpdatesDto.js'

class AuthService {
  registration = async (
    type?: 'individual' | 'legal',
    name?: string,
    email?: string,
    phone?: string,
    password?: string,
    inn?: string
  ) => {
    if (!type || !name || !email || !phone || !password) {
      throw new HTTPException(400, {
        message:
          'Указаны не все поля. Необходимо: тип (individual | legal), name, email, phone, password'
      })
    }

    if (type === 'legal' && !inn) {
      throw new HTTPException(400, {
        message: 'Для юр. лица необходимо указать ИНН'
      })
    }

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
    const tokens = await TokenService.generateTokens(user._id.toString())
    await TokenService.saveToken(user._id.toString(), tokens.refreshToken)

    return { user: userDto, ...tokens }
  }

  login = async (email?: string, password?: string) => {
    if (!email || !password) {
      throw new HTTPException(400, { message: 'Не указан email или пароль' })
    }

    const user = await User.findOne({ email })

    if (!user) {
      throw new HTTPException(404, {
        message: 'Пользователь с таким email не найден'
      })
    }

    const isPassEqual = await bcrypt.compare(password, user.password)

    if (!isPassEqual) {
      throw new HTTPException(400, { message: 'Неверный пароль' })
    }

    const userDto = new UserDto(user)
    const tokens = await TokenService.generateTokens(user._id.toString())
    await TokenService.saveToken(user._id.toString(), tokens.refreshToken)

    return { user: userDto, ...tokens }
  }

  me = async (id?: string) => {
    if (!id) {
      throw new HTTPException(400, { message: 'id не указан' })
    }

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

    const tokens = await TokenService.generateTokens(payload.userId)
    await TokenService.saveToken(payload.userId, tokens.refreshToken)

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken
    }
  }

  logout = async (userId?: string) => {
    if (!userId) {
      throw new HTTPException(400, { message: 'Отсутствует параметр userId' })
    }

    await Token.deleteMany({ user: userId })
  }

  change = async (userId?: string, updates?: UserDocument) => {
    if (!userId || !updates) {
      throw new HTTPException(400, { message: 'Отсутствует userId и updates' })
    }

    const updatesDto = new UserUpdatesDto(updates)

    const user = await User.findByIdAndUpdate(userId, updatesDto, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!user) {
      throw new HTTPException(404, { message: 'Пользователь не найден' })
    }

    return user
  }

  changeRole = async (
    email?: string,
    userId?: string,
    newRole?: 'user' | 'manager'
  ) => {
    if ((!email && !userId) || !newRole) {
      throw new HTTPException(400, {
        message: 'Указаны не все поля. Укажите email или userId и новую роль'
      })
    }

    if (newRole !== 'user' && newRole !== 'manager') {
      throw new HTTPException(400, {
        message: 'Доступные роли: user или manager'
      })
    }

    const user =
      (await User.findOne({ email })) ?? (await User.findById(userId))

    if (!user) {
      throw new HTTPException(404, { message: 'Изменяемый аккаунт не найден' })
    }

    user.role = newRole
    await user.save()

    return user
  }

  delete = async (
    issuerId?: string,
    userData?: { email?: string; userId?: string }
  ) => {
    if (!userData || (!userData.email && !userData.userId)) {
      throw new HTTPException(400, {
        message:
          'Отсутствует поле, по которому можно найти пользователя. Необходимо либо userId, либо email'
      })
    }

    const user =
      (await User.findOne({ email: userData.email })) ??
      (await User.findById(userData.userId))

    if (!user) {
      throw new HTTPException(404, { message: 'Удаляемый аккаунт не найден' })
    }

    const issuer = await User.findById(issuerId)

    if (!issuer) {
      throw new HTTPException(404, { message: 'Аккаунт менеджера не найден' })
    }

    if (issuer.role !== 'admin' && user.role === 'manager') {
      throw new HTTPException(403, {
        message: 'Удалять менеджеров может только админ'
      })
    }

    const deletedUser =
      (await User.findOneAndDelete({ email: userData.email })) ??
      (await User.findByIdAndDelete(userData.userId))

    return deletedUser
  }
}

export default new AuthService()
