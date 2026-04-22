'use client'

import styles from './Form.module.scss'
import Input from '@/components/Input'
import Button from '@/components/Button'
import CenteredPageLayout from '@/layouts/CenteredPageLayout'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthSchema } from '@/validation'
import { useCodeMail } from '@/api/query/mail/useCodeMail'
import { codeLoginStore } from '@/stores/codeLogin.store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

const Form = () => {
  const {
    formState: { errors },
    register,
    handleSubmit,
    reset
  } = useForm({
    resolver: zodResolver(AuthSchema.CodeLoginFormSchema)
  })

  const { error, mutate: sendCode, isPending: isLoading } = useCodeMail()
  const router = useRouter()

  useEffect(() => {
    const loginData = codeLoginStore.getTempData()

    if (loginData) {
      reset(loginData)
    }
  }, [])

  const onSubmit = (data: AuthSchema.CodeLoginForm) => {
    codeLoginStore.setTempData(data)
    sendCode(
      { email: data.email },
      {
        onSuccess: () => {
          codeLoginStore.setScreen('CODE')
        }
      }
    )
  }

  return (
    <CenteredPageLayout
      onBackButton={() => {
        router.back()
      }}
    >
      <section className={styles.form}>
        <div className={styles.form__title}>
          <h2>Вход по коду</h2>
          <p>Введите свою почту, и мы вышлем на нее код для входа</p>
        </div>
        <form
          className={styles.form__form}
          onSubmit={(e) => {
            void handleSubmit(onSubmit)(e)
          }}
          noValidate
        >
          <div className={styles.form__body}>
            <Input
              placeholder='yourcompany@mail.com'
              label='Email'
              error={errors.email?.message}
              required
              preventSpaces
              {...register('email')}
            />
          </div>
          <Button
            type='submit'
            color='filled'
            loading={isLoading}
          >
            Продолжить
          </Button>
          {error && <p className={styles.form__error}>{error.message}</p>}
        </form>
      </section>
    </CenteredPageLayout>
  )
}

export default Form
