import {
  type HydratedDocument,
  type InferSchemaType,
  Schema,
  model
} from 'mongoose'

const Spec = new Schema(
  {
    name: { type: String, required: true },
    value: { type: String, required: true }
  },
  { _id: false }
)

const Product = new Schema({
  name: { type: String, unique: true, required: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  value: { type: Number, required: true },
  specs: [Spec],
  amount: { type: Number, required: true },
  image: { type: String, required: true }
})

type IProduct = InferSchemaType<typeof Product>
export type ProductDocument = HydratedDocument<IProduct>

export default model('Product', Product)
