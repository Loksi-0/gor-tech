import extendApi from '@/shared/functions/extendApi'
import type validation from '@/types/apiData'
import type { apiResponse } from '@/types/apiData'
import { cache } from 'react'

const cms = extendApi('/cms')
type CmsResponse = apiResponse['Cms']

export const get = cache(async () => {
  return await cms.get<CmsResponse['get']>('')
})

export const getByParam = cache(
  async (content: validation.CmsSchema.Params['content']) => {
    return await cms.get<CmsResponse['getByParam']>(`/${content}`)
  }
)

export const update = (data: FormData) => {
  return cms.put<CmsResponse['update']>('', data)
}
