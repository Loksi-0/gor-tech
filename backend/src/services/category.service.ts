import { HTTPException } from 'hono/http-exception'
import Category from '../models/Category.js'
import type { CategorySchema } from '../validation/index.js'

class CategoryService {
  getAll = async () => {
    const categories = await Category.find()

    return categories
  }

  getOne = async (id: string) => {
    const category = await Category.findById(id)

    if (!category) {
      throw new HTTPException(404, { message: 'Категория не найдена' })
    }

    return category
  }

  create = async (data: CategorySchema.Create) => {
    const { name } = data

    const candidate = await Category.findOne({ name })

    if (candidate) {
      throw new HTTPException(409, {
        message: 'Данное имя категории уже занято'
      })
    }

    const category = await Category.create({ name })

    return category
  }

  update = async (data: CategorySchema.Update) => {
    const { categoryId, newName } = data

    const category = await Category.findById(categoryId)

    if (!category) {
      throw new HTTPException(404, { message: 'Категория не найдена' })
    }

    category.name = newName
    await category.save()

    return category
  }

  delete = async (data: CategorySchema.Delete) => {
    const { categoryId } = data

    const category = await Category.findByIdAndDelete(categoryId)

    if (!category) {
      throw new HTTPException(404, { message: 'Категория не найдена' })
    }

    return category
  }
}

export default new CategoryService()
