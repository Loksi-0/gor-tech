'use client'

import { FormProvider, useForm } from 'react-hook-form'
import styles from './CreateProductModal.module.scss'
import ImageInput from '@/components/ImageInput'
import { zodResolver } from '@hookform/resolvers/zod'
import { ProductSchema } from '@/validation'
import Input from '@/components/Input'
import NumberInput from '@/components/NumberInput'
import SpecsListInput from '@/components/SpecsListInput'
import TileRadioInput from '@/components/TileRadioInput'
import { useCategories } from '@/api/query/category/useCategories'
import Skeleton from '@/components/Skeleton'
import Button from '@/components/Button'
import { generateImageFormData } from '@/shared/functions/generateImageFormData'
import { useCreateProduct } from '@/api/query/product/useCreateProduct'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { ModalContext } from '@/components/Modal'

const CreateProductModal = () => {
  const { data: categories } = useCategories()
  const { mutate: create, isPending } = useCreateProduct()
  const { onClose } = useCustomContext(ModalContext)
  const methods = useForm({
    resolver: zodResolver(ProductSchema.CreateFormSchema)
  })

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = methods

  const onSubmit = (data: ProductSchema.CreateForm) => {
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
        <div className={styles.form__body}>
          <ImageInput
            name='imageInput'
            label='Загрузить изображение'
            error={
              errors.imageInput?.image?.message || errors.imageInput?.message
            }
          />
          <Input
            placeholder='CAT MD-3'
            label='Название'
            {...register('data.name')}
            error={errors.data?.name?.message}
            required
          />
          <NumberInput
            label='Базовая стоимость за час'
            name='data.value'
            measure='₽ / ч'
            placeholder='13 000'
            maxWidth={150}
            max={100000}
            min={0}
            required
            error={errors.data?.value?.message}
          />
          <NumberInput
            label='Количество техники'
            name='data.amount'
            measure='шт.'
            placeholder='4'
            max={500}
            min={0}
            required
            error={errors.data?.amount?.message}
          />
          <h4>Характеристики</h4>
          <SpecsListInput
            name='data.specs'
            error={errors.data?.specs?.message}
          />
          <h4>Категория</h4>
          {categories ? (
            <TileRadioInput
              name='data.category'
              options={categories.map((c) => ({
                title: c.name,
                value: c.id
              }))}
              required
              error={errors.data?.category?.message}
            />
          ) : (
            <>
              <Skeleton
                width={200}
                height={40}
                borderRadius={50}
              />
              <Skeleton
                width={200}
                height={40}
                borderRadius={50}
              />
              <Skeleton
                width={200}
                height={40}
                borderRadius={50}
              />
              <Skeleton
                width={200}
                height={40}
                borderRadius={50}
              />
              <Skeleton
                width={200}
                height={40}
                borderRadius={50}
              />
            </>
          )}
        </div>
        <Button
          color='filled'
          type='submit'
          loading={isPending}
        >
          Создать
        </Button>
      </form>
    </FormProvider>
  )
}

export default CreateProductModal
