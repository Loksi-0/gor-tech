import extendApi from '@/shared/functions/extendApi'
import type validation from '@/types/apiData'
import type { apiResponse } from '@/types/apiData'
import api from '../axios.config'

const products = extendApi('/products')
type ProductResponse = apiResponse['Product']

export const getAll = (query?: string) => {
  return api.get<ProductResponse['getAll']>(`/products${query || ''}`)
}

export const getOne = (id: string) => {
  return products.get<ProductResponse['getOne']>(`/${id}`)
}

export const create = (data: validation.ProductSchema.CreateForm) => {
  return products.post<ProductResponse['getOne']>('', data)
}

export const update = (data: validation.ProductSchema.UpdateForm) => {
  return products.put<ProductResponse['update']>('', data)
}

export const remove = (id: string) => {
  return products.delete<ProductResponse['delete']>(`/${id}`)
}
