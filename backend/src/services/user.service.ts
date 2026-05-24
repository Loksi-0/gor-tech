import UserDto from '../dtos/userDto.js'
import User from '../models/User.js'
import type { UserSchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'

class UserService {
  getAll = async () => {
    const users = await User.find()

    const usersDto = users.map((u) => new UserDto(u))

    return usersDto
  }

  getOne = async (id: string) => {
    const user = await User.findById(id)

    if (!user) {
      return apiError(ERROR_CODES.USER.NOT_FOUND, 'Пользователь не найден')
    }

    const userDto = new UserDto(user)

    return userDto
  }

  getManagers = async () => {
    const managers = await User.find({ role: 'manager' })

    const managersDto = managers.map((m) => new UserDto(m))

    return managersDto
  }

  getUsers = async () => {
    const managers = await User.find({ role: 'user' })

    const managersDto = managers.map((m) => new UserDto(m))

    return managersDto
  }

  update = async (userId: string, updates: UserSchema.Update) => {
    const user = await User.findByIdAndUpdate(userId, updates, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!user) {
      return apiError(ERROR_CODES.USER.NOT_FOUND, 'Пользователь не найден')
    }

    const userDto = new UserDto(user)

    return userDto
  }

  updateRole = async (data: UserSchema.UpdateRole) => {
    const { newRole, userId } = data

    const user = await User.findById(userId)

    if (!user) {
      return apiError(ERROR_CODES.USER.NOT_FOUND, 'Пользователь не найден')
    }

    user.role = newRole
    await user.save()

    const userDto = new UserDto(user)

    return userDto
  }

  delete = async (issuerRole: string, id: string) => {
    const user = await User.findById(id)

    if (!user) {
      return apiError(
        ERROR_CODES.USER.NOT_FOUND,
        'Удаляемый пользователь не найден'
      )
    }

    if (issuerRole !== 'admin' && user.role === 'manager') {
      return apiError(
        ERROR_CODES.ACCESS.ADMIN_ONLY,
        'Удалять менеджеров может только админ'
      )
    }

    const deletedUser = await User.findByIdAndDelete(id)

    if (!deletedUser) {
      return apiError(
        ERROR_CODES.USER.NOT_FOUND,
        'Удаляемый пользователь не найден'
      )
    }

    const deletedUserDto = new UserDto(deletedUser)

    return deletedUserDto
  }
}

export default new UserService()
