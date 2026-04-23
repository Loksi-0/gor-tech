import type { CallDocument } from '../models/Call.js'

class CallDto {
  phone: string
  isDone: boolean
  createdAt: number
  updatedAt: number

  constructor(model: CallDocument) {
    this.phone = model.phone
    this.isDone = model.isDone
    this.createdAt = model.createdAt.getTime()
    this.updatedAt = model.updatedAt.getTime()
  }
}

export default CallDto
