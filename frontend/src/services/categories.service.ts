import extendApi from '@/shared/functions/extendApi'
import type { Category } from '@/types/entities'

const categories = extendApi('/categories')

export const getAll = () => {
  return categories.get<Category[]>('/')
}

export const getOne = (id: string) => {
  return categories.get<Category>(`/${id}`)
}

export const create = (name: string) => {
  return categories.post<Category>('/', { name })
}

export const update = (categoryId: string, newName: string) => {
  return categories.put<Category>('/', { categoryId, newName })
}

export const remove = (id: string) => {
  return categories.delete<Category>(`/${id}`)
}
