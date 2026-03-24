import type { TariffDocument } from '../models/Tariff.js'

class TariffDto {
  districtId: string
  coefficient: number
  deliveryValue: number
  urgentValue: number
  createdAt: Timestamp
  updatedAt: Timestamp

  constructor(model: TariffDocument) {
    this.districtId = model._id.toString()
    this.coefficient = model.coefficient
    this.deliveryValue = model.deliveryValue
    this.urgentValue = model.urgentValue
    this.createdAt = model.createdAt.getTime()
    this.updatedAt = model.updatedAt.getTime()
  }
}

export default TariffDto
