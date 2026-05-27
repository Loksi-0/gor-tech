import type { CmsDocument, ICms } from '../models/Cms.js'

class CmsDto {
  name: string
  cities: string[]
  phone: string
  email: string
  advantages: string[]
  heroImage: string

  constructor(model: CmsDocument | ICms) {
    this.name = model.name
    this.cities = model.cities
    this.phone = model.phone
    this.email = model.email
    this.advantages = model.advantages
    this.heroImage = model.heroImage
  }
}

export default CmsDto
