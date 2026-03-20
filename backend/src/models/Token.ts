import {
  Schema,
  model,
  type HydratedDocument,
  type InferSchemaType
} from 'mongoose'

const Token = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    refreshToken: { type: String, unique: true, required: true }
  },
  {
    timestamps: true
  }
)

type IToken = InferSchemaType<typeof Token>
export type TokenDocument = HydratedDocument<IToken>

export default model('Token', Token)
