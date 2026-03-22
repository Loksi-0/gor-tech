import Category from '../models/Category.js'
import type { CategorySchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'

class CategoryService {
  getAll = async () => {
    const categories = await Category.find()

    return categories
  }

  getOne = async (id: string) => {
    const category = await Category.findById(id)

    if (!category) {
      return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
    }

    return category
  }

  create = async (data: CategorySchema.Create) => {
    const { name } = data

    const candidate = await Category.findOne({ name })

    if (candidate) {
      return apiError(
        ERROR_CODES.CATEGORY.ALREADY_EXISTS,
        'Данное имя категории уже занято'
      )
    }

    const category = await Category.create({ name })

    return category
  }

  update = async (data: CategorySchema.Update) => {
    const { categoryId, newName } = data

    const category = await Category.findById(categoryId)

    if (!category) {
      return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
    }

    category.name = newName
    await category.save()

    return category
  }

  delete = async (data: CategorySchema.Delete) => {
    const { categoryId } = data

    const category = await Category.findByIdAndDelete(categoryId)

    if (!category) {
      return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
    }

    return category
  }
}

export default new CategoryService()
