'use client'

import styles from './TestimonialsModal.module.scss'
import Input from '@/components/Input'
import Button from '@/components/Button'
import Modal from '@/components/Modal'
import Plus from '@/icons/Plus'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import { useState, useTransition } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { TestimonialSchema } from '@/validation'
import Textarea from '@/components/Textarea'
import RatingInput from '@/components/RatingInput'
import authStore from '@/stores/auth.store'
import { useRouter } from 'next/navigation'
import { PAGES } from '@/constants'
import useCreateTestimonial from '@/api/query/testimonial/useCreateTestimonial'
import { toast } from 'sonner'

const TestimonalsModal = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [a, startTransition] = useTransition()
  const methods = useForm({
    resolver: zodResolver(TestimonialSchema.CreateSchema)
  })
  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors
  } = methods
  const router = useRouter()
  const { mutate: create, isPending, error } = useCreateTestimonial()

  const onSubmit = (data: TestimonialSchema.Create) => {
    create(data, {
      onSuccess: () => {
        closeModal(setIsOpen)
        toast.success('Отзыв создан')
        startTransition(() => {
          router.refresh()
        })
      }
    })
  }

  return (
    <FormProvider {...methods}>
      <Modal
        title='Написать отзыв'
        isOpen={isOpen}
        onClose={() => {
          closeModal(setIsOpen)
        }}
      >
        <form
          className={styles.modal}
          onSubmit={(e) => {
            void handleSubmit(onSubmit)(e)
          }}
        >
          <div className={styles.modal__form}>
            <RatingInput
              name='rating'
              error={errors.rating?.message}
              onChange={() => {
                clearErrors('rating')
              }}
            />
            <Input
              placeholder='Иванов Иван'
              label='Ваше имя'
              {...register('name')}
              error={errors.name?.message}
              onChange={() => {
                clearErrors('name')
              }}
              required
            />
            <Textarea
              placeholder='Ваше мнение по поводу предоставленных услуг'
              label='Текст отзыва'
              {...register('content')}
              error={errors.content?.message}
              onChange={() => {
                clearErrors('content')
              }}
              required
            />
          </div>
          {error && <p className={styles.modal__error}>{error.message}</p>}
          <Button
            className={styles.modal__button}
            color='filled'
            type='submit'
            loading={isPending}
            animate
          >
            Создать отзыв
          </Button>
        </form>
      </Modal>
      <Button
        color='icon'
        className={styles.modal__openButton}
        onClick={() => {
          if (authStore.isAuth) {
            openModal(setIsOpen)
          } else {
            router.push(PAGES.LOGIN)
          }
        }}
      >
        <Plus />
      </Button>
    </FormProvider>
  )
}

export default TestimonalsModal
