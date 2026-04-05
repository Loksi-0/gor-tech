import type { ErrorCode } from '../../../backend/shared/constants/errorCodes'

export {}

declare global {
  type ApiError = {
    message: string
    code: ErrorCode
  }

  type ZodFlattenError = {
    [key: string]: string
  }
}
