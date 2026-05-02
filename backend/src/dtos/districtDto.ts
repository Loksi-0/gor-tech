import type { DistrictDocument } from '../models/District.js'

class DistrictDto {
  id: string
  name: string
  osmId: string
  location: DistrictDocument['location']
  region: string
  fiasCode: string

  constructor(model: DistrictDocument) {
    this.id = model._id.toString()
    this.name = model.name
    this.osmId = model.osmId
    this.location = model.location
    this.region = model.region
    this.fiasCode = model.fiasCode
  }
}

export default DistrictDto
