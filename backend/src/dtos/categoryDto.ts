import type { CategoryDocument } from '../models/Category.js'

class CategoryDto {
  id: string
  name: string

  constructor(model: CategoryDocument) {
    this.id = model._id.toString()
    this.name = model.name
  }
}

export default CategoryDto
