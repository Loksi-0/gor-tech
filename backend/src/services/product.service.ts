import Product from '../models/Product.js'
import Category from '../models/Category.js'
import type { ProductSchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'

class ProductService {
  getAll = async () => {
    const products = await Product.find()

    return products
  }

  getOne = async (id: string) => {
    const product = await Product.findById(id)

    if (!product) {
      return apiError(ERROR_CODES.PRODUCT.NOT_FOUND, 'Товар не найден')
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
        return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
      }

      updates.category = categoryFromDB._id.toString()
    }

    const product = await Product.findByIdAndUpdate(productId, updates, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!product) {
      return apiError(ERROR_CODES.PRODUCT.NOT_FOUND, 'Товар не найден')
    }

    return product
  }

  delete = async (data: ProductSchema.Detele) => {
    const { productId } = data

    const product = await Product.findByIdAndDelete(productId)

    if (!product) {
      return apiError(ERROR_CODES.PRODUCT.NOT_FOUND, 'Товар не найден')
    }

    return product
  }
}

export default new ProductService()
