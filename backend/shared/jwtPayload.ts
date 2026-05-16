import type { UserDocument } from '../src/models/User.js'

export type JwtPayload = {
  userId: string
  role: UserDocument['role']
}
