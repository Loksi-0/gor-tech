import { Schema, model, type HydratedDocument } from 'mongoose'
import type { UserDocument } from './User.js'

const Token = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    refreshToken: { type: String, unique: true, required: true }
  },
  {
    timestamps: true
  }
)

type IToken = {
  user: UserDocument['_id']
  refreshToken: string
  createdAt: Date
  updatedAt: Date
}

export type TokenDocument = HydratedDocument<IToken>

export default model('Token', Token)
