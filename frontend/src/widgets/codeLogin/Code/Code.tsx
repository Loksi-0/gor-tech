'use client'

import CenteredPageLayout from '@/layouts/CenteredPageLayout'
import styles from './Code.module.scss'
import { IMaskInput } from 'react-imask'
import cx from 'clsx'
import Button from '@/components/Button'
import ArrowRight from '@/icons/ArrowRight'
import { codeLoginStore } from '@/stores/codeLogin.store'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthSchema } from '@/validation'
import { useCodeLogin } from '@/api/query/auth/useCodeLogin'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import { useCodeMail } from '@/api/query/mail/useCodeMail'
import { orderStore } from '@/stores/order.store'
import { PAGES } from '@/constants'

const Code = () => {
  const {
    error,
    mutate: codeLogin,
    isPending: isLoading,
    isIdle
  } = useCodeLogin()
  const {
    control,
    formState: { errors },
    handleSubmit,
    clearErrors
  } = useForm({
    resolver: zodResolver(AuthSchema.CodeFormSchema)
  })
  const { mutate: sendCode, isPending: isCodeSending } = useCodeMail()
  const formRef = useAutoAnimate<HTMLFormElement>([error?.message])

  const loginData = codeLoginStore.getTempData()
  if (!loginData && isIdle) {
    codeLoginStore.setScreen('FORM')
    return null
  }

  const onSubmit = (data: AuthSchema.CodeForm) => {
    if (!loginData) {
      return
    }

    codeLogin(
      {
        ...loginData,
        code: data.code
      },
      {
        onSuccess: () => {
          codeLoginStore.clearTempData()
          const hasOrders = orderStore.products.length >= 1
          const target = hasOrders ? PAGES.ORDER : PAGES.ACCOUNT
          window.location.href = target
        }
      }
    )
  }

  return (
    <CenteredPageLayout
      onBackButton={() => {
        codeLoginStore.setScreen('FORM')
      }}
    >
      <section className={styles.code}>
        <div className={styles.code__title}>
          <h1 className='h2'>Введите код из почты</h1>
          <p>
            Мы отправили код на{' '}
            <span className={styles.code__email}>{loginData?.email}</span>.
            Пожалуйста, введите код из почты, чтобы подтвердить, что почта
            принадлежит именно вам
          </p>
        </div>
        <form
          onSubmit={(e) => {
            void handleSubmit(onSubmit)(e)
          }}
          className={styles.code__form}
          noValidate
          ref={formRef}
        >
          <div className={styles.code__body}>
            <Controller
              name='code'
              control={control}
              render={({ field: { onChange, value, ref: controllerRef } }) => (
                <IMaskInput
                  mask='000000'
                  className={cx(styles.code__input, 'h2', [
                    { [styles.invalid]: errors.code }
                  ])}
                  value={value}
                  ref={controllerRef}
                  placeholder='000000'
                  inputMode='numeric'
                  onAccept={(value) => {
                    onChange(value)
                    clearErrors('code')
                  }}
                  required
                />
              )}
            />
            <Button
              color='none'
              loading={isCodeSending}
              onClick={() => {
                if (!loginData) {
                  return
                }

                sendCode({ email: loginData.email })
              }}
            >
              Отправить код еще раз
            </Button>
          </div>
          {error && <p className={styles.code__error}>{error.message}</p>}
          <Button
            color='none'
            type='submit'
            loading={isLoading}
          >
            Продолжить{' '}
            <div className={styles.code__arrowButton}>
              <ArrowRight />
            </div>
          </Button>
        </form>
      </section>
    </CenteredPageLayout>
  )
}

export default Code
