import extendApi from '@/shared/functions/extendApi'
import type validation from '@/types/apiData'
import type { apiResponse } from '@/types/apiData'

const users = extendApi('/users')
type UserResponse = apiResponse['User']

export const getAll = () => {
  return users.get<UserResponse['getAll']>('')
}

export const getOne = (id: string) => {
  return users.get<UserResponse['getOne']>(`/${id}`)
}

export const getManagers = () => {
  return users.get<UserResponse['getManagers']>('/managers')
}

export const getUsers = () => {
  return users.get<UserResponse['getUsers']>('/users')
}

export const update = (data: validation.UserSchema.Update) => {
  return users.put<UserResponse['update']>('/update', data)
}

export const updateRole = (data: validation.UserSchema.UpdateRole) => {
  return users.put<UserResponse['updateRole']>('/update-role', data)
}

export const remove = (id: string) => {
  return users.delete<UserResponse['delete']>(`/${id}`)
}
