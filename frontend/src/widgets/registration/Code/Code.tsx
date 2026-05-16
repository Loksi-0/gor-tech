'use client'

import CenteredPageLayout from '@/layouts/CenteredPageLayout'
import styles from './Code.module.scss'
import { IMaskInput } from 'react-imask'
import cx from 'clsx'
import Button from '@/components/Button'
import ArrowRight from '@/icons/ArrowRight'
import { useRegistration } from '@/api/query/auth/useRegistration'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AuthSchema } from '@/validation'
import { registrationStore } from '@/stores/registration.store'
import { orderStore } from '@/stores/order.store'
import { PAGES } from '@/constants'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import { useCodeMail } from '@/api/query/mail/useCodeMail'

const Code = () => {
  const {
    error,
    mutate: registration,
    isPending: isLoading,
    isIdle
  } = useRegistration()
  const { mutate: sendCode, isPending: isCodeSending } = useCodeMail()

  const {
    handleSubmit,
    control,
    formState: { errors },
    clearErrors
  } = useForm({
    resolver: zodResolver(AuthSchema.CodeFormSchema)
  })
  const formRef = useAutoAnimate<HTMLFormElement>([error?.message])

  const registrationData = registrationStore.getTempData()
  if (!registrationData && isIdle) {
    registrationStore.setScreen('FORM')
    return null
  }

  const onSubmit = (data: AuthSchema.CodeForm) => {
    if (!registrationData) {
      return
    }

    registration(
      {
        ...registrationData,
        code: data.code
      },
      {
        onSuccess: (d) => {
          registrationStore.clearTempData()

          if (d.user.role === 'user') {
            const hasOrders = orderStore.products.length >= 1
            const target = hasOrders ? PAGES.ORDER : PAGES.ACCOUNT

            window.location.href = target
          } else {
            window.location.href = PAGES.ADMIN
          }
        }
      }
    )
  }

  return (
    <CenteredPageLayout
      onBackButton={() => {
        registrationStore.setScreen('FORM')
      }}
    >
      <section className={styles.code}>
        <div className={styles.code__title}>
          <h1 className='h2'>Введите код из почты</h1>
          <p>
            Мы отправили код на{' '}
            <span className={styles.code__email}>
              {registrationData?.email}
            </span>
            . Пожалуйста, введите код из почты, чтобы подтвердить, что почта
            принадлежит именно вам
          </p>
        </div>
        <form
          onSubmit={(e) => {
            void handleSubmit(onSubmit)(e)
          }}
          className={styles.code__form}
          ref={formRef}
          noValidate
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
                if (!registrationData) {
                  return
                }

                sendCode({ email: registrationData.email })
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
