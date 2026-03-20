import {
  Schema,
  model,
  type HydratedDocument,
  type InferSchemaType
} from 'mongoose'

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

type IUser = InferSchemaType<typeof User>
export type UserDocument = HydratedDocument<IUser>

export default model('User', User)
