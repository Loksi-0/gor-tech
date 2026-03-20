import { HTTPException } from 'hono/http-exception'
import Product from '../models/Product.js'
import Category from '../models/Category.js'
import type { ProductSchema } from '../validation/index.js'

class ProductService {
  getAll = async () => {
    const products = await Product.find()

    return products
  }

  getOne = async (id: string) => {
    const product = await Product.findById(id)

    if (!product) {
      throw new HTTPException(404, { message: 'Товар не найден' })
    }

    return product
  }

  create = async (data: ProductSchema.Create) => {
    const { name, category, value, specs, amount } = data

    const product = await Product.create({
      name,
      category,
      value,
      specs,
      amount
    })

    return product
  }

  update = async (data: ProductSchema.Update) => {
    const { productId, updates } = data

    if (updates.category) {
      const categoryFromDB = await Category.findById(updates.category)

      if (!categoryFromDB) {
        throw new HTTPException(404, { message: 'Категория не найдена' })
      }

      updates.category = categoryFromDB._id.toString()
    }

    const product = await Product.findByIdAndUpdate(productId, updates, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!product) {
      throw new HTTPException(404, { message: 'Товар не найден' })
    }

    return product
  }

  delete = async (data: ProductSchema.Detele) => {
    const { productId } = data

    const product = await Product.findByIdAndDelete(productId)

    if (!product) {
      throw new HTTPException(404, { message: 'Товар не найден' })
    }

    return product
  }
}

export default new ProductService()
