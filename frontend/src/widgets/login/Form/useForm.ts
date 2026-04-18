import useAnimate from '@/shared/hooks/useAnimate'
import useApiError from '@/shared/hooks/useApiError'
import { AuthSchema } from '@/validation'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import z from 'zod'
import { useLogin } from '@/api/query/auth/useLogin'
import { orderStore } from '@/stores/order.store'
import { PAGES } from '@/constants'

const useForm = () => {
  const [errors, setErrors] = useState<{
    email?: string[]
    password?: string[]
  } | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    setErrors(null)
    setApiError(null)
  }, [email, password])

  const formRef = useRef<HTMLFormElement | null>(null)
  const { onAction } = useAnimate(formRef, { onlyHeight: true })
  const { mutate: login, isPending: isLoading } = useLogin()

  const catchApiError = useApiError({
    onValidationError: (errors) => {
      setErrors(errors)
    },
    onLogicError: (error) => {
      onAction(() => {
        setApiError(error)
      })
    },
    onInternalError: () => {
      setApiError('Непредвиденная ошибка. Попробуйте позже')
    }
  })

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setApiError(null)

    const result = AuthSchema.LoginSchema.safeParse({
      email,
      password
    })

    if (!result.success) {
      setErrors(z.flattenError(result.error).fieldErrors)
      return
    }

    setErrors(null)
    login(result.data, {
      onSuccess: () => {
        const hasOrders = orderStore.products.length >= 1
        const target = hasOrders ? PAGES.ORDER : PAGES.ACCOUNT
        window.location.href = target
      },
      onError: catchApiError
    })
  }

  return {
    onSubmit,
    formRef,
    email,
    setEmail,
    password,
    setPassword,
    errors,
    apiError,
    isLoading
  }
}

export default useForm
