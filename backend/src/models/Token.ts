import {
  Schema,
  model,
  type HydratedDocument,
  type InferSchemaType
} from 'mongoose'

const Token = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  refreshToken: { type: String, required: true },
  fingerprint: { type: String, required: true },
  userAgent: String,
  ip: String,
  createdAt: { type: Date, default: Date.now, expires: '30d' }
})

Token.index({ userId: 1, fingerprint: 1 }, { unique: true })

type IToken = InferSchemaType<typeof Token>
export type TokenDocument = HydratedDocument<IToken>

export default model('Token', Token)
