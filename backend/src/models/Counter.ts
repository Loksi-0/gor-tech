import { Schema, model } from 'mongoose'

const Counter = new Schema({
  name: { type: String, unique: true, required: true },
  seq: { type: Number, default: 1 }
})

export default model('Counter', Counter)
