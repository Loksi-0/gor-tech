'use client'

import styles from './Form.module.scss'
import Input from '@/components/Input'
import PasswordInput from '@/components/PasswordInput'
import Button from '@/components/Button'
import Link from 'next/link'
import { PAGES } from '@/constants'
import FormPageLayout from '@/layouts/FormPageLayout'
import RadioInput from '@/components/RadioInput'
import MaskInput from '@/components/MaskInput'
import { FormProvider, useForm, Watch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthSchema } from '@/validation'
import { useCodeMail } from '@/api/query/mail/useCodeMail'
import { registrationStore } from '@/stores/registration.store'
import { useEffect } from 'react'

const Form = () => {
  const methods = useForm({
    resolver: zodResolver(AuthSchema.RegistrationSchema),
    shouldUnregister: true,
    defaultValues: {
      type: 'individual'
    }
  })
  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
    reset,
    control
  } = methods
  const { error, mutate: sendCode, isPending: isLoading } = useCodeMail()

  useEffect(() => {
    const registrationData = registrationStore.getTempData()

    if (registrationData) {
      reset(registrationData)
    }
  }, [])

  const onSubmit = (data: AuthSchema.Registration) => {
    registrationStore.setTempData(data)
    sendCode(
      { email: data.email },
      {
        onSuccess: () => {
          registrationStore.setScreen('CODE')
        }
      }
    )
  }

  return (
    <FormPageLayout client>
      <FormProvider {...methods}>
        <section className={styles.form}>
          <div className={styles.form__title}>
            <h2>Регистрация личного кабинета</h2>
            <p>
              Личный кабинет нужен для удобного управления заявками и
              взаимодействия с системой
            </p>
          </div>
          <form
            className={styles.form__form}
            onSubmit={(e) => {
              void handleSubmit(onSubmit)(e)
            }}
            noValidate
          >
            <div className={styles.form__body}>
              <RadioInput
                name='type'
                options={[
                  {
                    title: 'Физлицо',
                    value: 'individual'
                  },
                  {
                    title: 'Юрлицо',
                    value: 'legal'
                  }
                ]}
              />
              <Watch
                control={control}
                name='type'
                render={(type) =>
                  type === 'individual' ? (
                    <>
                      <Input
                        placeholder='Иванов Иван Иванович'
                        label='ФИО'
                        error={errors.name?.message}
                        required
                        {...register('name')}
                        onChange={() => {
                          clearErrors('name')
                        }}
                      />
                      <Input
                        placeholder='yourcompany@mail.com'
                        label='Email'
                        error={errors.email?.message}
                        required
                        preventSpaces
                        {...register('email')}
                        onChange={() => {
                          clearErrors('email')
                        }}
                      />
                      <MaskInput
                        name='phone'
                        mask='0 (000) 000-00-00'
                        placeholder='8 (800) 100-10-10'
                        label='Телефон'
                        error={errors.phone?.message}
                        required
                        onChange={() => {
                          clearErrors('phone')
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
                      <PasswordInput
                        placeholder='Пароль'
                        label='Повторите пароль'
                        error={errors.confirmedPassword?.message}
                        {...register('confirmedPassword')}
                        onChange={() => {
                          clearErrors('confirmedPassword')
                        }}
                      />
                    </>
                  ) : (
                    <>
                      <Input
                        placeholder='ООО “Нанопластик”'
                        label='Название компании'
                        error={errors.name?.message}
                        required
                        {...register('name')}
                        onChange={() => {
                          clearErrors('name')
                        }}
                      />
                      <MaskInput
                        name='inn'
                        mask='0000000000'
                        placeholder='10 знаков'
                        label='ИНН'
                        error={errors.inn?.message}
                        required
                        onChange={() => {
                          clearErrors('inn')
                        }}
                      />
                      <Input
                        placeholder='yourcompany@mail.com'
                        label='Email'
                        error={errors.email?.message}
                        required
                        preventSpaces
                        {...register('email')}
                        onChange={() => {
                          clearErrors('email')
                        }}
                      />
                      <MaskInput
                        name='phone'
                        mask='0 (000) 000-00-00'
                        placeholder='8 (800) 100-10-10'
                        label='Контактный телефон'
                        error={errors.phone?.message}
                        required
                        onChange={() => {
                          clearErrors('phone')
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
                      <PasswordInput
                        placeholder='Пароль'
                        label='Повторите пароль'
                        error={errors.confirmedPassword?.message}
                        {...register('confirmedPassword')}
                        onChange={() => {
                          clearErrors('confirmedPassword')
                        }}
                      />
                    </>
                  )
                }
              />
            </div>
            <Button
              type='submit'
              color='filled'
              loading={isLoading}
            >
              Зарегистрироваться
            </Button>
            {error && <p className={styles.form__error}>{error.message}</p>}
          </form>
          <Link
            href={PAGES.LOGIN}
            className={styles.form__link}
          >
            Уже есть личный кабинет?{' '}
            <span className={styles.form__linkAccent}>Войти</span>
          </Link>
        </section>
      </FormProvider>
    </FormPageLayout>
  )
}

export default Form
