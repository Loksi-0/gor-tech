'use client'

import styles from './Form.module.scss'
import Input from '@/components/Input'
import PasswordInput from '@/components/PasswordInput'
import Button from '@/components/Button'
import Link from 'next/link'
import { PAGES } from '@/constants'
import useForm from './useForm'

const Form = () => {
  const {
    onSubmit,
    formRef,
    email,
    setEmail,
    password,
    setPassword,
    errors,
    apiError,
    isLoading
  } = useForm()

  return (
    <section className={styles.form}>
      <h2>Вход в личный кабинет</h2>
      <form
        className={styles.form__form}
        onSubmit={(e) => {
          void onSubmit(e)
        }}
        ref={formRef}
        noValidate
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
            value={email}
            setValue={setEmail}
            error={errors?.email?.[0]}
            required
            trim
          />
          <PasswordInput
            placeholder='Пароль'
            label='Пароль'
            value={password}
            setValue={setPassword}
            error={errors?.password?.[0]}
          />
        </div>
        <Button
          type='submit'
          color='filled'
          loading={isLoading}
        >
          Войти
        </Button>
        {apiError && <p className={styles.form__error}>{apiError}</p>}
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
