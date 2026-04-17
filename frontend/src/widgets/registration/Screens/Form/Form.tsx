'use client'

import styles from './Form.module.scss'
import Input from '@/components/Input'
import PasswordInput from '@/components/PasswordInput'
import Button from '@/components/Button'
import Link from 'next/link'
import { PAGES } from '@/constants'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { RegistrationContext } from '@/contexts/RegistrationContext/RegistrationContext'
import FormPageLayout from '@/layouts/FormPageLayout'
import RadioInput from '@/components/RadioInput'
import MaskInput from '@/components/MaskInput'

const Form = () => {
  const {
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
    errors,
    apiError,
    isLoading
  } = useCustomContext(RegistrationContext)

  return (
    <FormPageLayout>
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
            void onSubmit(e)
          }}
          ref={formRef}
          noValidate
        >
          <div className={styles.form__body}>
            <RadioInput
              value={type}
              setValue={setType}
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
            {type === 'individual' ? (
              <>
                <Input
                  placeholder='Иванов Иван Иванович'
                  label='ФИО'
                  value={name}
                  setValue={setName}
                  error={errors?.name?.[0]}
                  required
                />
                <Input
                  placeholder='yourcompany@mail.com'
                  label='Email'
                  value={email}
                  setValue={setEmail}
                  error={errors?.email?.[0]}
                  required
                  trim
                />
                <MaskInput
                  mask='0 (000) 000-00-00'
                  placeholder='8 (800) 100-10-10'
                  label='Телефон'
                  value={phone}
                  setValue={setPhone}
                  error={errors?.phone?.[0]}
                  required
                />
                <PasswordInput
                  placeholder='Пароль'
                  label='Пароль'
                  value={password}
                  setValue={setPassword}
                  error={errors?.password?.[0]}
                />
                <PasswordInput
                  placeholder='Пароль'
                  label='Повторите пароль'
                  value={confirmedPassword}
                  setValue={setConfirmedPassword}
                  error={errors?.confirmedPassword?.[0]}
                />
              </>
            ) : (
              <>
                <Input
                  placeholder='ООО “Нанопластик”'
                  label='Название компании'
                  value={name}
                  setValue={setName}
                  error={errors?.name?.[0]}
                  required
                />
                <MaskInput
                  mask='0000000000'
                  placeholder='10 знаков'
                  label='ИНН'
                  value={inn}
                  setValue={setInn}
                  error={errors?.inn?.[0]}
                  required
                />
                <Input
                  placeholder='yourcompany@mail.com'
                  label='Email'
                  value={email}
                  setValue={setEmail}
                  error={errors?.email?.[0]}
                  required
                  trim
                />
                <MaskInput
                  mask='0 (000) 000-00-00'
                  placeholder='8 (800) 100-10-10'
                  label='Контактный телефон'
                  value={phone}
                  setValue={setPhone}
                  error={errors?.phone?.[0]}
                  required
                />
                <PasswordInput
                  placeholder='Пароль'
                  label='Пароль'
                  value={password}
                  setValue={setPassword}
                  error={errors?.password?.[0]}
                />
                <PasswordInput
                  placeholder='Пароль'
                  label='Повторите пароль'
                  value={confirmedPassword}
                  setValue={setConfirmedPassword}
                  error={errors?.confirmedPassword?.[0]}
                />
              </>
            )}
          </div>
          <Button
            type='submit'
            color='filled'
            loading={isLoading}
          >
            Зарегистрироваться
          </Button>
          {apiError && <p className={styles.form__error}>{apiError}</p>}
        </form>
        <Link
          href={PAGES.LOGIN}
          className={styles.form__link}
        >
          Уже есть личный кабинет?{' '}
          <span className={styles.form__linkAccent}>Войти</span>
        </Link>
      </section>
    </FormPageLayout>
  )
}

export default Form
