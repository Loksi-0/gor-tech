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

export const create = (data: FormData) => {
  return categories.post<CategoriesResponse['create']>('', data)
}

export const update = (data: FormData) => {
  return categories.put<CategoriesResponse['update']>('', data)
}

export const remove = (id: string) => {
  return categories.delete<CategoriesResponse['delete']>(`/${id}`)
}
