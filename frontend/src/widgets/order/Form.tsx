'use client'

import { useForm } from 'react-hook-form'
import styles from './Form.module.scss'
import { zodResolver } from '@hookform/resolvers/zod'
import { OrderSchema } from '@/validation'
import Input from '@/components/Input'

const Form = () => {
  const {
    formState: { errors },
    handleSubmit,
    register
  } = useForm({
    resolver: zodResolver(OrderSchema.CreateSchema)
  })

  const onSubmit = (data: OrderSchema.Create) => {
    console.log(data)
  }

  return (
    <section className={styles.form}>
      <h1 className='h2'>Создание заявки</h1>
      <form
        className={styles.form__form}
        onSubmit={(e) => {
          void handleSubmit(onSubmit)(e)
        }}
        noValidate
      >
        <Input
          placeholder='г. Екатеринбург, ул. Пушкина, д. 13'
          label='Адрес'
          required
          error={errors.address?.message}
          {...register('address')}
        />
      </form>
    </section>
  )
}

export default Form
