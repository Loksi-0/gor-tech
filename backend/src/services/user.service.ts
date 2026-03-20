import { HTTPException } from 'hono/http-exception'
import UserDto from '../dtos/userDto.js'
import User from '../models/User.js'
import type { UserSchema } from '../validation/index.js'

class UserService {
  getAll = async () => {
    const users = await User.find()

    const usersDto = users.map((u) => new UserDto(u))

    return usersDto
  }

  getOne = async (id: string) => {
    const user = await User.findById(id)

    if (!user) {
      throw new HTTPException(404, { message: 'Пользователь не найден' })
    }

    const userDto = new UserDto(user)

    return userDto
  }

  getManagers = async () => {
    const managers = await User.find({ role: 'manager' })

    const managersDto = managers.map((m) => new UserDto(m))

    return managersDto
  }

  update = async (userId: string, updates: UserSchema.Update) => {
    const user = await User.findByIdAndUpdate(userId, updates, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!user) {
      throw new HTTPException(404, { message: 'Пользователь не найден' })
    }

    return user
  }

  updateRole = async (data: UserSchema.UpdateRole) => {
    const { newRole, userId } = data

    if (newRole !== 'user' && newRole !== 'manager') {
      throw new HTTPException(400, {
        message: 'Доступные роли: user или manager'
      })
    }

    const user = await User.findById(userId)

    if (!user) {
      throw new HTTPException(404, { message: 'Изменяемый аккаунт не найден' })
    }

    user.role = newRole
    await user.save()

    return user
  }

  delete = async (issuerId: string, data: UserSchema.Delete) => {
    const { userId } = data

    const user = await User.findById(userId)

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

    const deletedUser = await User.findByIdAndDelete(userId)

    return deletedUser
  }
}

export default new UserService()
