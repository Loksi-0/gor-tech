import type { CallDocument } from '../models/Call.js'

class CallDto {
  id: string
  phone: string
  isDone: boolean
  createdAt: number
  updatedAt: number

  constructor(model: CallDocument) {
    this.id = model._id.toString()
    this.phone = model.phone
    this.isDone = model.isDone
    this.createdAt = model.createdAt.getTime()
    this.updatedAt = model.updatedAt.getTime()
  }
}

export default CallDto
