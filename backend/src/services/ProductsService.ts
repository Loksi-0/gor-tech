import { HTTPException } from 'hono/http-exception'
import Product from '../models/Product.js'
import Category from '../models/Category.js'
import type { Types } from 'mongoose'

class ProductsService {
  getAll = async () => {
    const products = await Product.find()

    return products
  }

  getOne = async (id: string) => {
    if (!id) {
      throw new HTTPException(400, { message: 'id не указано' })
    }

    const product = await Product.findById(id)

    if (!product) {
      throw new HTTPException(404, { message: 'Товар не найден' })
    }

    return product
  }

  create = async (
    name?: string,
    category?: string,
    value?: number,
    specs?: { name: string; value: unknown }[],
    amount?: number
  ) => {
    if (!name || !category || !value || !specs || !specs[0] || !amount) {
      throw new HTTPException(400, {
        message:
          'Некоторые параметры не указаны. Необходимо: название, категория, стоимость, характеристики, количество'
      })
    }

    const product = await Product.create({
      name,
      category,
      value,
      specs,
      amount
    })

    return product
  }

  update = async (
    id?: string,
    updates?: {
      name?: string
      category?: string | Types.ObjectId
      value?: number
      specs?: { name: string; value: unknown }[]
      amount?: number
    }
  ) => {
    if (!id) {
      throw new HTTPException(400, { message: 'id не указан' })
    }

    if (!updates) {
      throw new HTTPException(400, { message: 'поле "updates" не указано' })
    }

    if (updates.category) {
      const categoryFromDB = await Category.findById(updates.category)

      if (!categoryFromDB) {
        throw new HTTPException(404, { message: 'Категория не найдена' })
      }

      updates.category = categoryFromDB._id
    }

    const product = await Product.findByIdAndUpdate(id, updates, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!product) {
      throw new HTTPException(404, { message: 'Товар не найден' })
    }

    return product
  }

  delete = async (id?: string) => {
    if (!id) {
      throw new HTTPException(400, { message: 'id не указан' })
    }

    const product = await Product.findByIdAndDelete(id)

    if (!product) {
      throw new HTTPException(404, { message: 'Товар не найден' })
    }

    return product
  }
}

export default new ProductsService()
