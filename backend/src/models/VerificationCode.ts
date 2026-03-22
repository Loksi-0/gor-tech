import { Schema, model } from 'mongoose'

const VerificationCode = new Schema({
  email: { type: String, required: true },
  code: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 300 }
})

export default model('VerificationCode', VerificationCode)
