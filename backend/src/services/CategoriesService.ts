import { HTTPException } from 'hono/http-exception'
import Category from '../models/Category.js'

class CategoriesService {
  getAll = async () => {
    const categories = await Category.find()

    return categories
  }

  getOne = async (id?: string) => {
    if (!id) {
      throw new HTTPException(400, { message: 'id категории не указан' })
    }

    const category = await Category.findById(id)

    if (!category) {
      throw new HTTPException(404, { message: 'Категория не найдена' })
    }

    return category
  }

  create = async (name?: string) => {
    if (!name) {
      throw new HTTPException(400, { message: 'Имя категории не указано' })
    }

    const candidate = await Category.findOne({ name })

    if (candidate) {
      throw new HTTPException(409, {
        message: 'Данное имя категории уже занято'
      })
    }

    const category = await Category.create({ name })

    return category
  }

  update = async (id?: string, newName?: string) => {
    if (!id || !newName) {
      throw new HTTPException(400, {
        message: 'id или новое имя категории не указано'
      })
    }

    const category = await Category.findById(id)

    if (!category) {
      throw new HTTPException(404, { message: 'Категория не найдена' })
    }

    category.name = newName
    await category.save()

    return category
  }

  delete = async (id?: string) => {
    if (!id) {
      throw new HTTPException(400, { message: 'id категории не указан' })
    }

    const category = await Category.findByIdAndDelete(id)

    if (!category) {
      throw new HTTPException(404, { message: 'Категория не найдена' })
    }

    return category
  }
}

export default new CategoriesService()
