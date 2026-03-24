import Category from '../models/Category.js'
import type { CategorySchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'
import CategoryDto from '../dtos/categoryDto.js'

class CategoryService {
  getAll = async () => {
    const categories = await Category.find()

    const categoriesDto = categories.map((c) => new CategoryDto(c))

    return categoriesDto
  }

  getOne = async (id: string) => {
    const category = await Category.findById(id)

    if (!category) {
      return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
    }

    const categoryDto = new CategoryDto(category)

    return categoryDto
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
    const categoryDto = new CategoryDto(category)

    return categoryDto
  }

  update = async (data: CategorySchema.Update) => {
    const { categoryId, newName } = data

    const category = await Category.findById(categoryId)

    if (!category) {
      return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
    }

    category.name = newName
    await category.save()

    const categoryDto = new CategoryDto(category)

    return categoryDto
  }

  delete = async (id: string) => {
    const category = await Category.findByIdAndDelete(id)

    if (!category) {
      return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
    }

    const categoryDto = new CategoryDto(category)

    return categoryDto
  }
}

export default new CategoryService()
