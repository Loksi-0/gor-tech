import extendApi from '@/shared/functions/extendApi'
import type validation from '@/types/apiData'
import type { apiResponse } from '@/types/apiData'
import { cache } from 'react'

const cms = extendApi('/cms')
type CmsResponse = apiResponse['Cms']

export const get = cache(async () => {
  return await cms.get<CmsResponse['getLean']>('')
})

export const getByParam = cache(
  async (content: validation.CmsSchema.Params['content']) => {
    return await cms.get<CmsResponse['getByParam']>(`/${content}`)
  }
)

export const changeStringField = (
  content: validation.CmsSchema.Params['content'],
  data: validation.CmsSchema.ChangeContent
) => {
  return cms.put<CmsResponse['changeStringField']>(`/${content}`, data)
}

export const appendArrayField = (
  content: validation.CmsSchema.Params['content'],
  data: validation.CmsSchema.ChangeContent
) => {
  return cms.put<CmsResponse['appendArrayField']>(`/append/${content}`, data)
}

export const removeArrayField = (
  content: validation.CmsSchema.Params['content'],
  data: validation.CmsSchema.ChangeContent
) => {
  return cms.put<CmsResponse['removeArrayField']>(`/remove/${content}`, data)
}

export const changeHeroImage = (data: validation.CmsSchema.ImageForm) => {
  return cms.put<CmsResponse['setHeroImage']>('/hero-image', data)
}
