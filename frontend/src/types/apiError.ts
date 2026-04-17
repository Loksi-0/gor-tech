import type { AxiosError } from 'axios'
import type { ErrorCode } from '../../../backend/shared/constants/errorCodes'

export type ApiError = {
  message: string
  code: ErrorCode
}

export type ZodFlattenError = {
  [key: string]: string
}

declare module '@tanstack/react-query' {
  interface Register {
    defaultError: AxiosError
  }
}
