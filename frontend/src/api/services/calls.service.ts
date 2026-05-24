import extendApi from '@/shared/functions/extendApi'
import type { apiResponse } from '@/types/apiData'
import type { CallSchema } from '@/validation'

const calls = extendApi('/calls')
type CallsResponse = apiResponse['Call']

export const getAll = () => {
  return calls.get<CallsResponse['getAll']>('')
}

export const getOne = (id: string) => {
  return calls.get<CallsResponse['getOne']>(`/${id}`)
}

export const getActive = () => {
  return calls.get<CallsResponse['getActive']>('/active')
}

export const create = (data: CallSchema.Create) => {
  return calls.post<CallsResponse['create']>('', data)
}

export const setIsDone = (data: CallSchema.SetIsDone) => {
  return calls.put<CallsResponse['setIsDone']>('', data)
}
