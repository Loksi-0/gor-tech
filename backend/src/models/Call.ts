import {
  Schema,
  type HydratedDocument,
  type InferSchemaType,
  model
} from 'mongoose'

const Call = new Schema(
  {
    phone: { type: String, required: true },
    isDone: { type: Boolean, required: true }
  },
  {
    timestamps: true
  }
)

type ICall = InferSchemaType<typeof Call>
export type CallDocument = HydratedDocument<ICall>

export default model('Call', Call)
