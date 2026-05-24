'use client'

import { FormProvider, useForm } from 'react-hook-form'
import styles from './CreateCategoryModal.module.scss'
import { zodResolver } from '@hookform/resolvers/zod'
import { CategorySchema } from '@/validation'
import ImageInput from '@/components/ImageInput'
import Button from '@/components/Button'
import Input from '@/components/Input'
import { generateImageFormData } from '@/shared/functions/generateImageFormData'
import { useCreateCategory } from '@/api/query/category/useCreateCategory'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { ModalContext } from '@/components/Modal'

const CreateCategoryModal = () => {
  const { mutate: create, isPending } = useCreateCategory()
  const { onClose } = useCustomContext(ModalContext)
  const methods = useForm({
    resolver: zodResolver(CategorySchema.CreateFormSchema),
    mode: 'onChange'
  })

  const {
    register,
    formState: { errors },
    handleSubmit
  } = methods

  const onSubmit = (data: CategorySchema.CreateForm) => {
    const formData = generateImageFormData({
      image: data.imageInput.image,
      imageName: data.imageInput.imageName,
      data: data.data
    })

    create(formData, {
      onSuccess: onClose
    })
  }

  return (
    <FormProvider {...methods}>
      <form
        className={styles.form}
        onSubmit={(e) => {
          void handleSubmit(onSubmit)(e)
        }}
      >
        <ImageInput
          label='Выберите изображение категории'
          error={
            errors.imageInput?.message || errors.imageInput?.image?.message
          }
          name='imageInput'
        />
        <Input
          placeholder='Подъемные краны'
          label='Название категории'
          error={errors.data?.name?.message}
          {...register('data.name')}
          required
        />
        <Button
          type='submit'
          color='filled'
          loading={isPending}
        >
          Создать
        </Button>
      </form>
    </FormProvider>
  )
}

export default CreateCategoryModal
