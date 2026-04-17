/* eslint-disable no-unused-vars */
import { AxiosError } from 'axios'
import type { ZodFlattenError } from '@/types/apiError'

type UseApiErrorProps = {
  onValidationError: (errors: ZodFlattenError) => void
  onLogicError: (error: string) => void
  onInternalError: () => void
}

const useApiError = (props: UseApiErrorProps) => {
  const { onValidationError, onInternalError, onLogicError } = props

  const catchApiError = (e: unknown) => {
    if (e instanceof AxiosError) {
      if (e.status === 422) {
        const data = e.response?.data as ZodFlattenError

        onValidationError(data)
      } else if (e.status === 500) {
        onInternalError()
      } else {
        const message = e.message
        onLogicError(message)
      }
    } else {
      onInternalError()
    }
  }

  return catchApiError
}

export default useApiError
