import {
  type HydratedDocument,
  type InferSchemaType,
  Schema,
  model
} from 'mongoose'

const Product = new Schema({
  name: { type: String, unique: true, required: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  value: { type: Number, required: true },
  specs: [
    {
      name: String,
      value: String
    }
  ],
  amount: { type: Number, required: true }
})

type IProduct = InferSchemaType<typeof Product>
export type ProductDocument = HydratedDocument<IProduct>

export default model('Product', Product)
