import { MailsService } from '@/api/services'
import { PAGES } from '@/constants'
import useAnimate from '@/shared/hooks/useAnimate'
import useApiError from '@/shared/hooks/useApiError'
import { codeSchema } from '@/validation/zod-types/codeSchema'
import { emailSchema } from '@/validation/zod-types/emailSchema'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import z from 'zod'
import { useCodeLogin } from '@/api/query/auth/useCodeLogin'
import { orderStore } from '@/stores/order.store'

const useCodeLoginContext = () => {
  const [screen, setScreen] = useState<'FORM' | 'CODE'>('FORM')

  const [isCodeInvalid, setIsCodeInvalid] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{
    email?: string[]
  } | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')

  useEffect(() => {
    setErrors(null)
    setApiError(null)
  }, [email])

  const formRef = useRef<HTMLFormElement | null>(null)
  const { onAction } = useAnimate(formRef, { onlyHeight: true })
  const { mutate: codeLogin, isPending: isCodeLoading } = useCodeLogin()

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

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    try {
      event.preventDefault()
      setApiError(null)

      const result = emailSchema.safeParse(email)

      if (!result.success) {
        setErrors({
          email: z.flattenError(result.error).formErrors
        })
        return
      }

      setIsLoading(true)

      await MailsService.verificationCode({ email })

      setIsLoading(false)
      setErrors(null)
      setScreen('CODE')
    } catch (e) {
      catchApiError(e)
    } finally {
      setIsLoading(false)
    }
  }

  const submitCode = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = codeSchema.safeParse(code)

    if (!result.success) {
      setIsCodeInvalid(true)
      onAction(() => {
        setApiError(z.flattenError(result.error).formErrors[0])
      })
      return
    }

    setIsCodeInvalid(false)
    codeLogin(
      {
        email,
        code
      },
      {
        onSuccess: () => {
          setApiError(null)
          const hasOrders = orderStore.products.length >= 1
          const target = hasOrders ? PAGES.ORDER : PAGES.ACCOUNT
          window.location.href = target
        },
        onError: catchApiError
      }
    )
  }

  return {
    screen,
    onSubmit,
    formRef,
    email,
    setEmail,
    code,
    setCode,
    errors,
    apiError,
    isLoading,
    isCodeLoading,
    submitCode,
    isCodeInvalid
  }
}

export type CodeLoginContextValue = ReturnType<typeof useCodeLoginContext>

export default useCodeLoginContext
