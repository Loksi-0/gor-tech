import type { ProductDocument } from '../models/Product.js'

class ProductDto {
  id: string
  name: string
  categoryId: string
  value: number
  specs: {
    name?: string | null
    value?: string | null
  }[]
  amount: number
  image: string

  constructor(model: ProductDocument) {
    this.id = model._id.toString()
    this.name = model.name
    this.categoryId = model.category.toString()
    this.value = model.value
    this.specs = model.specs
    this.amount = model.amount
    this.image = model.image
  }
}

export default ProductDto
