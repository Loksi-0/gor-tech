import Product from '../models/Product.js'
import Category from '../models/Category.js'
import type { ProductSchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'
import ProductDto from '../dtos/productDto.js'
import { deleteFile } from '../helpers/saveFile.js'
import { compressAndSaveImage } from '../helpers/compressAndSaveImage.js'

class ProductService {
  getAll = async (query: ProductSchema.Query) => {
    const filter: Record<string, unknown> = {}

    if (query.category) {
      const category = await Category.findOne({ slug: query.category })

      if (!category) {
        return apiError(ERROR_CODES.CATEGORY.NOT_FOUND, 'Категория не найдена')
      }
      filter.category = category._id.toString()
    }

    if (query.select) {
      filter._id = {
        $in: query.select
      }
    }

    const products = await Product.find(filter)

    const productsDto = products.map((p) => new ProductDto(p))

    return productsDto
  }

  getOne = async (id: string) => {
    const product = await Product.findById(id)

    if (!product) {
      return apiError(ERROR_CODES.PRODUCT.NOT_FOUND, 'Товар не найден')
    }

    const productDto = new ProductDto(product)

    return productDto
  }

  create = async (data: ProductSchema.CreateForm) => {
    const { image, imageName } = data
    const { name, category, value, specs, amount } = data.data

    const candidate = await Product.findOne({ name })

    if (candidate) {
      return apiError(
        ERROR_CODES.PRODUCT.ALREADY_EXISTS,
        'Товар с таким названием уже существует'
      )
    }

    const imageLink = await compressAndSaveImage(image, imageName, 'products')

    const product = await Product.create({
      name,
      category,
      value,
      specs,
      amount,
      image: imageLink
    })

    const productDto = new ProductDto(product)

    return productDto
  }

  update = async (data: ProductSchema.UpdateForm) => {
    const { image, imageName } = data
    const { productId, updates } = data.data

    if (updates?.category) {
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

    if (image && imageName) {
      await deleteFile(product.image)
      const imageLink = await compressAndSaveImage(image, imageName, 'products')

      product.image = imageLink
    }
    await product.save()

    const productDto = new ProductDto(product)

    return productDto
  }

  delete = async (id: string) => {
    const product = await Product.findByIdAndDelete(id)

    if (!product) {
      return apiError(ERROR_CODES.PRODUCT.NOT_FOUND, 'Товар не найден')
    }

    await deleteFile(product.image)
    const productDto = new ProductDto(product)

    return productDto
  }
}

export default new ProductService()
