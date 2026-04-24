import {
  Schema,
  model,
  type HydratedDocument,
  type InferSchemaType
} from 'mongoose'

const Cms = new Schema({
  name: { type: String, required: true, unique: true },
  cities: { type: [String], required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  advantages: { type: [String], required: true },
  heroImage: { type: String, required: true }
})

export type ICms = InferSchemaType<typeof Cms>
export type CmsDocument = HydratedDocument<ICms>

export default model('Cms', Cms)
