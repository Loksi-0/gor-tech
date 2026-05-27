import ERROR_CODES from '../../shared/constants/errorCodes.js'
import CmsDto from '../dtos/cmsDto.js'
import apiError from '../helpers/apiError.js'
import { compressAndSaveImage } from '../helpers/compressAndSaveImage.js'
import { deleteFile } from '../helpers/saveFile.js'
import Cms from '../models/Cms.js'
import type { CmsSchema } from '../validation/index.js'

class CmsService {
  get = async () => {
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

    const cms = await this.get()

    const result = cms[content]

    if (!result) {
      return apiError(
        ERROR_CODES.CMS.CONTENT_NOT_FOUND,
        'Не удалось найти содержимое'
      )
    }

    return result
  }

  update = async (data: CmsSchema.Update) => {
    const { image, imageName, data: updates } = data

    const cms = await Cms.findOneAndUpdate({ name: 'cms' }, updates, {
      returnDocument: 'after',
      runValidators: true
    })

    if (!cms) {
      return apiError(
        ERROR_CODES.CMS.DOCUMENT_NOT_FOUND,
        'Не удалось найти обьект cms'
      )
    }

    if (image && imageName) {
      await deleteFile(cms.heroImage)
      const imageLink = await compressAndSaveImage(image, imageName, 'cms')

      cms.heroImage = imageLink
    }
    await cms.save()

    const cmsDto = new CmsDto(cms)

    return cmsDto
  }
}

export default new CmsService()
