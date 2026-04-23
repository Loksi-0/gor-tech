import extendApi from '@/shared/functions/extendApi'
import type { apiResponse } from '@/types/apiData'

const categories = extendApi('/categories')
type CategoriesResponse = apiResponse['Category']

export const getAll = () => {
  return categories.get<CategoriesResponse['getAll']>('')
}

export const getOne = (id: string) => {
  return categories.get<CategoriesResponse['getOne']>(`/${id}`)
}

export const create = (name: string) => {
  return categories.post<CategoriesResponse['create']>('', { name })
}

export const update = (categoryId: string, newName: string) => {
  return categories.put<CategoriesResponse['update']>('', {
    categoryId,
    newName
  })
}

export const remove = (id: string) => {
  return categories.delete<CategoriesResponse['delete']>(`/${id}`)
}
