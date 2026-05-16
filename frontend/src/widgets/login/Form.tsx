'use client'

import styles from './Form.module.scss'
import Input from '@/components/Input'
import PasswordInput from '@/components/PasswordInput'
import Button from '@/components/Button'
import Link from 'next/link'
import { PAGES } from '@/constants'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthSchema } from '@/validation'
import { useLogin } from '@/api/query/auth/useLogin'
import { orderStore } from '@/stores/order.store'

const Form = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors
  } = useForm({
    resolver: zodResolver(AuthSchema.LoginSchema)
  })

  const { error, mutate: login, isPending } = useLogin()

  const onSubmit = (data: AuthSchema.Login) => {
    login(data, {
      onSuccess: (d) => {
        if (d.user.role === 'user') {
          const hasOrders = orderStore.products.length >= 1
          const target = hasOrders ? PAGES.ORDER : PAGES.ACCOUNT

          window.location.href = target
        } else {
          window.location.href = PAGES.ADMIN
        }
      }
    })
  }

  return (
    <section className={styles.form}>
      <h2>Вход в личный кабинет</h2>
      <form
        className={styles.form__form}
        onSubmit={(e) => {
          void handleSubmit(onSubmit)(e)
        }}
      >
        <div className={styles.form__codeLogin}>
          <Button
            className={styles.form__codeLoginButton}
            color='outlined'
            navigate={PAGES.CODE_LOGIN}
            small
          >
            Войти по коду
          </Button>
        </div>
        <div className={styles.form__body}>
          <Input
            placeholder='yourcompany@mail.com'
            label='Email'
            error={errors.email?.message}
            inputMode='email'
            preventSpaces
            required
            {...register('email')}
            onChange={() => {
              clearErrors('email')
            }}
          />
          <PasswordInput
            placeholder='Пароль'
            label='Пароль'
            error={errors.password?.message}
            {...register('password')}
            onChange={() => {
              clearErrors('password')
            }}
          />
        </div>
        <Button
          type='submit'
          color='filled'
          loading={isPending}
        >
          Войти
        </Button>
        {error && <p className={styles.form__error}>{error.message}</p>}
      </form>
      <Link
        href={PAGES.REGISTRATION}
        className={styles.form__link}
      >
        Нет личного кабинета?{' '}
        <span className={styles.form__linkAccent}>Зарегистрироваться</span>
      </Link>
    </section>
  )
}

export default Form
