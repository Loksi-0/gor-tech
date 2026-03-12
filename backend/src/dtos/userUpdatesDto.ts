import type { UserDocument } from '../models/User.js'

class UserUpdatesDto {
  type: 'individual' | 'legal'
  name: string
  phone: string
  inn?: string | null

  constructor(updates: UserDocument) {
    this.type = updates.type
    this.name = updates.name
    this.phone = updates.phone
    this.inn = updates.inn
  }
}

export default UserUpdatesDto
