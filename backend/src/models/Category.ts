import { type HydratedDocument, Schema, model } from 'mongoose'

const Category = new Schema({
  name: { type: String, unique: true, required: true }
})

type ICategory = {
  name: string
}

export type CategoryDocument = HydratedDocument<ICategory>

export default model('Category', Category)
