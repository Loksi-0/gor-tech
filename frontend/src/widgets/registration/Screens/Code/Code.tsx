'use client'

import CenteredPageLayout from '@/layouts/CenteredPageLayout'
import styles from './Code.module.scss'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { RegistrationContext } from '@/contexts/RegistrationContext/RegistrationContext'
import { IMaskInput } from 'react-imask'
import { useRef } from 'react'
import cx from 'clsx'
import Button from '@/components/Button'
import ArrowRight from '@/icons/ArrowRight'

const Code = () => {
  const {
    email,
    code,
    setCode,
    submitCode,
    apiError,
    formRef,
    isCodeInvalid,
    isLoading
  } = useCustomContext(RegistrationContext)

  const codeRef = useRef(null)

  return (
    <CenteredPageLayout>
      <section className={styles.code}>
        <div className={styles.code__title}>
          <h1 className='h2'>Введите код из почты</h1>
          <p>
            Мы отправили код на{' '}
            <span className={styles.code__email}>{email}</span>. Пожалуйста,
            введите код из почты, чтобы подтвердить, что почта принадлежит
            именно вам
          </p>
        </div>
        <form
          ref={formRef}
          onSubmit={(e) => {
            void submitCode(e)
          }}
          className={styles.code__form}
          noValidate
        >
          <IMaskInput
            mask='000000'
            className={cx(styles.code__input, 'h2', [
              { [styles.invalid]: isCodeInvalid }
            ])}
            value={code}
            ref={codeRef}
            placeholder='000000'
            inputMode='numeric'
            onAccept={(value) => {
              setCode(value)
            }}
            required
          />
          {apiError && <p className={styles.code__error}>{apiError}</p>}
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
