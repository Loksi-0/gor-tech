import { Schema, model, type HydratedDocument } from 'mongoose'

const User = new Schema(
  {
    type: { type: String, enum: ['individual', 'legal'], required: true },
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    inn: { type: String, default: null },
    role: {
      type: String,
      enum: ['user', 'manager', 'admin'],
      default: 'user'
    }
  },
  {
    timestamps: true
  }
)

type IUser = {
  type: 'individual' | 'legal'
  name: string
  email: string
  phone: string
  password: string
  inn?: string | null
  createdAt: Date
  updatedAt: Date
  role: 'user' | 'manager' | 'admin'
}

export type UserDocument = HydratedDocument<IUser>

export default model('User', User)
