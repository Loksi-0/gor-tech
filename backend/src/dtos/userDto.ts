import type { UserDocument } from '../models/User.js'
import type { Timestamp } from '../types/globals.js'

class UserDto {
  id: string
  type: 'individual' | 'legal'
  name: string
  email: string
  phone: string
  inn?: string | null
  createdAt: Timestamp
  updatedAt: Timestamp
  role: 'user' | 'manager' | 'admin'

  constructor(model: UserDocument) {
    this.id = model._id.toString()
    this.type = model.type
    this.name = model.name
    this.email = model.email
    this.phone = model.phone
    this.inn = model.inn
    this.createdAt = model.createdAt.getTime()
    this.updatedAt = model.updatedAt.getTime()
    this.role = model.role
  }
}

export default UserDto
