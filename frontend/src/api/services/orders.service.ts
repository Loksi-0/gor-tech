import extendApi from '@/shared/functions/extendApi'
import type validation from '@/types/apiData'
import type { apiResponse } from '@/types/apiData'

const orders = extendApi('/orders')
type OrderResponse = apiResponse['Order']

export const getAllByUser = () => {
  return orders.get<OrderResponse['getAllByUser']>('')
}

export const getOneByUser = (id: string) => {
  return orders.get<OrderResponse['getOneByUser']>(`/${id}`)
}

export const getAll = () => {
  return orders.get<OrderResponse['getAll']>('/protected/')
}

export const getActive = () => {
  return orders.get<OrderResponse['getActive']>('/protected/active')
}

export const getOne = (id: string) => {
  return orders.get<OrderResponse['getOne']>(`/protected/${id}`)
}

export const create = (data: validation.OrderSchema.Create) => {
  return orders.post<OrderResponse['create']>('', data)
}

export const confirm = (data: validation.OrderSchema.Confirm) => {
  return orders.put<OrderResponse['confirm']>('/confirm', data)
}

export const cancel = (data: validation.OrderSchema.Cancel) => {
  return orders.put<OrderResponse['cancel']>('/cancel', data)
}

export const finish = (data: validation.OrderSchema.Cancel) => {
  return orders.put<OrderResponse['finish']>('/finish', data)
}

export const changeStatus = (data: validation.OrderSchema.ChangeStatus) => {
  return orders.put<OrderResponse['changeStatus']>('/change-status', data)
}

export const change = (data: validation.OrderSchema.Change) => {
  return orders.put<OrderResponse['change']>('/change', data)
}

export const changeManager = (data: validation.OrderSchema.ChangeManager) => {
  return orders.put<OrderResponse['changeManager']>('/change-manager', data)
}

export const setDocument = (data: validation.OrderSchema.SetDocument) => {
  return orders.put<OrderResponse['setDocument']>('/set-document', data)
}
