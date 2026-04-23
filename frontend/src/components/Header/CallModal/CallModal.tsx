'use client'

import styles from './CallModal.module.scss'
import { useState } from 'react'
import Button from '@/components/Button'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CallSchema } from '@/validation'
import Modal from '@/components/Modal'
import MaskInput from '@/components/MaskInput'
import { useCreateCall } from '@/api/query/call/useCreateCall'
import { toast } from 'sonner'

const CallModal = () => {
  const [isOpen, setIsOpen] = useState(false)
  const methods = useForm({
    resolver: zodResolver(CallSchema.CreateSchema)
  })
  const {
    formState: { errors },
    handleSubmit,
    clearErrors
  } = methods
  const { mutate: create, isPending, error } = useCreateCall()

  const onSubmit = (data: CallSchema.Create) => {
    create(data, {
      onSuccess: () => {
        closeModal(setIsOpen)
        toast.success(
          'Звонок успешно заказан. Вам перезвонят как можно скорее!'
        )
      }
    })
  }

  return (
    <FormProvider {...methods}>
      <Modal
        className={styles.modal}
        title='Заказать звонок'
        isOpen={isOpen}
        onClose={() => {
          closeModal(setIsOpen)
        }}
      >
        <form
          className={styles.form}
          onSubmit={(e) => {
            void handleSubmit(onSubmit)(e)
          }}
        >
          <div className={styles.form__body}>
            <MaskInput
              placeholder='8 (800) 100-10-10'
              name='phone'
              mask='0 (000) 000-00-00'
              label='Ваш номер телефона'
              error={errors.phone?.message}
              onChange={() => {
                clearErrors('phone')
              }}
              required
            />
            {error && <p className={styles.form__error}>{error.message}</p>}
          </div>
          <Button
            className={styles.form__button}
            type='submit'
            color='filled'
            loading={isPending}
            animate
          >
            Заказать звонок
          </Button>
        </form>
      </Modal>
      <Button
        color='outlined'
        small
        onClick={() => {
          openModal(setIsOpen)
        }}
      >
        Заказать звонок
      </Button>
    </FormProvider>
  )
}

export default CallModal
