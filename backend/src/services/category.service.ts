import Category from '../models/Category.js'
import type { CategorySchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'
import CategoryDto from '../dtos/categoryDto.js'
import { deleteFile } from '../helpers/saveFile.js'
import { slugy } from '../helpers/slugy.js'
import { compressAndSaveImage } from '../helpers/compressAndSaveImage.js'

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

  create = async (data: CategorySchema.CreateForm) => {
    const { image, imageName } = data
    const { name } = data.data

    const slug = slugy(name).toLowerCase()
    const candidate = await Category.findOne({
      $or: [
        {
          slug
        },
        { name }
      ]
    })

    if (candidate) {
      return apiError(
        ERROR_CODES.CATEGORY.ALREADY_EXISTS,
        'Данное имя категории уже занято'
      )
    }

    const imageLink = await compressAndSaveImage(image, imageName, 'categories')

    const category = await Category.create({ name, image: imageLink, slug })
    const categoryDto = new CategoryDto(category)

    return categoryDto
  }

  update = async (data: CategorySchema.UpdateForm) => {
    const { image, imageName } = data
    const { categoryId, name } = data.data

    const category = await Category.findById(categoryId)

    if (!category) {
      return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
    }

    if (image && imageName) {
      await deleteFile(category.image)
      const imageLink = await compressAndSaveImage(
        image,
        imageName,
        'categories'
      )

      category.image = imageLink
    }
    if (name) {
      category.name = name
    }
    await category.save()

    const categoryDto = new CategoryDto(category)

    return categoryDto
  }

  delete = async (id: string) => {
    const category = await Category.findByIdAndDelete(id)

    if (!category) {
      return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
    }

    await deleteFile(category.image)
    const categoryDto = new CategoryDto(category)

    return categoryDto
  }
}

export default new CategoryService()
