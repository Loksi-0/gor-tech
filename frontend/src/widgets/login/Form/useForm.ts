import { MainContext } from '@/app/contexts/MainContext'
import { PAGES } from '@/constants'
import useAnimate from '@/shared/hooks/useAnimate'
import useApiError from '@/shared/hooks/useApiError'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { AuthSchema } from '@/validation'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import z from 'zod'

const useForm = () => {
  const [isLoading, setIsLoading] = useState(false)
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
  const { authStore } = useCustomContext(MainContext)
  const router = useRouter()

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    try {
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
      setIsLoading(true)
      await authStore.login(result.data)

      router.push(PAGES.ACCOUNT)
    } catch (e: unknown) {
      catchApiError(e)
    } finally {
      setIsLoading(false)
    }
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
