import { type HydratedDocument, Schema, type Types, model } from 'mongoose'

const Product = new Schema({
  name: { type: String, required: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  value: { type: Number, required: true },
  specs: [
    {
      name: String,
      value: Schema.Types.Mixed
    }
  ],
  amount: { type: Number, required: true }
})

type IProduct = {
  name: string
  category: Types.ObjectId
  value: number
  specs: { name: string; value: unknown }[]
  amount: number
}

export type ProductDocument = HydratedDocument<IProduct>

export default model('Product', Product)
