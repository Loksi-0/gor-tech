import ERROR_CODES from '../../shared/constants/errorCodes.js'
import CmsDto from '../dtos/cmsDto.js'
import apiError from '../helpers/apiError.js'
import { compressAndSaveImage } from '../helpers/compressAndSaveImage.js'
import Cms from '../models/Cms.js'
import type { CmsSchema } from '../validation/index.js'

class CmsService {
  get = async () => {
    const cms = await Cms.findOne({ name: 'cms' })

    if (!cms) {
      return apiError(
        ERROR_CODES.CMS.DOCUMENT_NOT_FOUND,
        'Не удалось найти обьект cms'
      )
    }

    return cms
  }

  getLean = async () => {
    const cms = await Cms.findOne({ name: 'cms' }).lean()

    if (!cms) {
      return apiError(
        ERROR_CODES.CMS.DOCUMENT_NOT_FOUND,
        'Не удалось найти обьект cms'
      )
    }

    const cmsDto = new CmsDto(cms)

    return cmsDto
  }

  getByParam = async (params: CmsSchema.Params) => {
    const { content } = params

    const cms = await this.getLean()

    const result = cms[content]

    if (!result) {
      return apiError(
        ERROR_CODES.CMS.CONTENT_NOT_FOUND,
        'Не удалось найти содержимое'
      )
    }

    return result
  }

  changeStringField = async (
    params: CmsSchema.Params,
    data: CmsSchema.ChangeContent
  ) => {
    const { content } = params
    const { value } = data

    const cms = await this.get()

    if (typeof cms[content] !== 'string') {
      return apiError(
        ERROR_CODES.CMS.WRONG_TYPE,
        'Данное поле не имеет тип строки'
      )
    }

    cms[content] = value

    return new CmsDto(cms)
  }

  appendArrayField = async (
    params: CmsSchema.Params,
    data: CmsSchema.ChangeContent
  ) => {
    const { content } = params
    const { value } = data

    const cms = await this.get()

    if (!Array.isArray(cms[content])) {
      return apiError(
        ERROR_CODES.CMS.WRONG_TYPE,
        'Изменяемое поле не имеет тип массива'
      )
    }

    cms[content].push(value)
    await cms.save()

    return new CmsDto(cms)
  }

  removeArrayField = async (
    params: CmsSchema.Params,
    data: CmsSchema.ChangeContent
  ) => {
    const { content } = params
    const { value } = data

    const cms = await this.get()

    if (!Array.isArray(cms[content])) {
      return apiError(
        ERROR_CODES.CMS.WRONG_TYPE,
        'Изменяемое поле не имеет тип массива'
      )
    }

    const index = cms[content].findIndex((val) => val === value)

    if (index === -1) {
      return apiError(
        ERROR_CODES.CMS.CONTENT_NOT_FOUND,
        'Удаляемый элемент не найден'
      )
    }

    cms[content].splice(index, 1)
    await cms.save()

    return new CmsDto(cms)
  }

  setHeroImage = async (data: CmsSchema.ImageForm) => {
    const { image, imageName } = data

    const cms = await this.get()

    const imageLink = await compressAndSaveImage(image, imageName, 'cms')

    cms.heroImage = imageLink
    await cms.save()

    return new CmsDto(cms)
  }
}

export default new CmsService()
