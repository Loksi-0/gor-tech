import {
  type HydratedDocument,
  type InferSchemaType,
  Schema,
  model
} from 'mongoose'

const Category = new Schema({
  name: { type: String, unique: true, required: true },
  image: { type: String, required: true },
  slug: { type: String, unique: true, required: true }
})

type ICategory = InferSchemaType<typeof Category>
export type CategoryDocument = HydratedDocument<ICategory>

export default model('Category', Category)
