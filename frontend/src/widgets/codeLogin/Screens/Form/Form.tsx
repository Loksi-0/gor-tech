'use client'

import styles from './Form.module.scss'
import Input from '@/components/Input'
import Button from '@/components/Button'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { CodeLoginContext } from '@/contexts/CodeLoginContext/CodeLoginContext'
import CenteredPageLayout from '@/layouts/CenteredPageLayout'

const Form = () => {
  const { onSubmit, formRef, email, setEmail, errors, isLoading } =
    useCustomContext(CodeLoginContext)

  return (
    <CenteredPageLayout>
      <section className={styles.form}>
        <div className={styles.form__title}>
          <h2>Вход по коду</h2>
          <p>Введите свою почту, и мы вышлем на нее код для входа</p>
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
            <Input
              placeholder='yourcompany@mail.com'
              label='Email'
              value={email}
              setValue={setEmail}
              error={errors?.email?.[0]}
              required
              trim
            />
          </div>
          <Button
            type='submit'
            color='filled'
            loading={isLoading}
          >
            Продолжить
          </Button>
        </form>
      </section>
    </CenteredPageLayout>
  )
}

export default Form
