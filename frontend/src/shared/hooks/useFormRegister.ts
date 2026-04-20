'use client'

import {
  useFormContext,
  type RegisterOptions,
  type UseFormRegister
} from 'react-hook-form'

export const useFormRegister = <T extends Record<string, unknown>>(
  register: UseFormRegister<T>
) => {
  const context = useFormContext()

  const reg = (name: string, options?: RegisterOptions<T>) => {
    return register(name, {
      ...options,
      onChange: () => {
        context.clearErrors(name)
      }
    })
  }

  return reg
}
