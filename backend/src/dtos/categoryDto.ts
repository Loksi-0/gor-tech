import type { CategoryDocument } from '../models/Category.js'

class CategoryDto {
  id: string
  name: string
  image: string
  slug: string

  constructor(model: CategoryDocument) {
    this.id = model._id.toString()
    this.name = model.name
    this.image = model.image
    this.slug = model.slug
  }
}

export default CategoryDto
