import type { Types } from 'mongoose'
import type { ITariff, TariffDocument } from '../models/Tariff.js'
import type { Timestamp } from '../types/globals.js'

class TariffDto {
  id: string
  districtId: string
  coefficient: number
  deliveryValue: number
  urgentValue: number
  createdAt: Timestamp
  updatedAt: Timestamp

  constructor(model: TariffDocument | (ITariff & { _id: Types.ObjectId })) {
    this.id = model._id.toString()
    this.districtId = model.districtId.toString()
    this.coefficient = model.coefficient
    this.deliveryValue = model.deliveryValue
    this.urgentValue = model.urgentValue
    this.createdAt = model.createdAt.getTime()
    this.updatedAt = model.updatedAt.getTime()
  }
}

export default TariffDto
