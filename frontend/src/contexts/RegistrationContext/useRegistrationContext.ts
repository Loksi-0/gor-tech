import { MailsService } from '@/api/services'
import { PAGES } from '@/constants'
import useAnimate from '@/shared/hooks/useAnimate'
import useApiError from '@/shared/hooks/useApiError'
import { AuthSchema } from '@/validation'
import { codeSchema } from '@/validation/zod-types/codeSchema'
import { useEffect, useRef, useState, type SubmitEvent } from 'react'
import z from 'zod'
import { useRegistration } from '@/api/query/auth/useRegistration'
import { orderStore } from '@/stores/order.store'

const useRegistrationContext = () => {
  const [screen, setScreen] = useState<'FORM' | 'CODE'>('FORM')

  const [isCodeInvalid, setIsCodeInvalid] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<{
    email?: string[]
    password?: string[]
    type?: string[]
    inn?: string[]
    name?: string[]
    phone?: string[]
    confirmedPassword?: string[]
  } | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [type, setType] = useState('individual')
  const [inn, setInn] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmedPassword, setConfirmedPassword] = useState('')
  const [code, setCode] = useState('')

  useEffect(() => {
    setErrors(null)
    setApiError(null)
  }, [email, password, type, inn, name, phone, confirmedPassword])

  const formRef = useRef<HTMLFormElement | null>(null)
  const { onAction } = useAnimate(formRef, { onlyHeight: true })
  const { mutate: registration, isPending: isRegistrationLoading } =
    useRegistration()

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

      const result = AuthSchema.RegistrationSchema.safeParse({
        email,
        password,
        confirmedPassword,
        inn,
        type,
        name,
        phone
      })

      if (!result.success) {
        setErrors(z.flattenError(result.error).fieldErrors)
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
    registration(
      {
        email,
        password,
        confirmedPassword,
        inn,
        type,
        name,
        phone,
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
    type,
    setType,
    inn,
    setInn,
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    password,
    setPassword,
    confirmedPassword,
    setConfirmedPassword,
    code,
    setCode,
    errors,
    apiError,
    isLoading,
    isRegistrationLoading,
    submitCode,
    isCodeInvalid
  }
}

export type RegistrationContextValue = ReturnType<typeof useRegistrationContext>

export default useRegistrationContext
