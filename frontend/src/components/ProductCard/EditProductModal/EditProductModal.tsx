'use client'

import type { Product } from '@/types/entities'
import styles from './EditProductModal.module.scss'
import EditableImage from '@/components/EditableImage'
import { useUpdateProduct } from '@/api/query/product/useUpdateProduct'
import { useState } from 'react'
import EditableText from '@/components/EditableText'
import EditableNumber from '@/components/EditableNumber'
import EditableTile from '@/components/EditableTile'
import { useCategories } from '@/api/query/category/useCategories'
import EditableSpecsList from '@/components/EditableSpecsList'

const EditProductModal = ({ product }: { product: Product }) => {
  const { data: categories } = useCategories()
  const [serverData, setServerData] = useState<Product | null>(null)
  const [listError, setListError] = useState<string | null>(null)
  const { mutate: update } = useUpdateProduct(product.id, setServerData)

  return (
    <div className={styles.modal}>
      <EditableImage
        defaultSrc={serverData?.image || product.image}
        label='Изменить картинку'
        onChange={(data) => {
          update({
            image: data.image,
            imageName: data.imageName
          })
        }}
      />
      <EditableText
        className='h4'
        defaultValue={product.name}
        onSubmit={(data) => {
          update({
            data: {
              name: data
            }
          })
        }}
      />
      <ul className={styles.modal__list}>
        <li className={styles.modal__item}>
          <p>Количество</p>
          <EditableNumber
            onSubmit={(data) => {
              update({
                data: {
                  amount: data
                }
              })
            }}
            defaultValue={product.amount}
            min={0}
            max={500}
          />
        </li>
        <li className={styles.modal__item}>
          <p>Базовая стоимость</p>
          <EditableNumber
            onSubmit={(data) => {
              update({
                data: {
                  value: data
                }
              })
            }}
            defaultValue={product.value}
            min={0}
            max={100000}
          />
        </li>
      </ul>
      <div className={styles.modal__section}>
        <h4>Характеристики</h4>
        <EditableSpecsList
          error={listError || undefined}
          onChange={(data) => {
            if (!data[0]) {
              setListError('Необходимо заполнить хотя бы 1 характеристику')
              return
            }

            setListError(null)
            update({
              data: {
                specs: data
              }
            })
          }}
          defaultValue={product.specs}
        />
      </div>
      {categories && (
        <div className={styles.modal__section}>
          <h4>Категория</h4>
          <EditableTile
            options={categories.map((c) => ({
              title: c.name,
              value: c.id
            }))}
            defaultValue={product.categoryId}
            onChange={(data) => {
              update({
                data: {
                  category: data
                }
              })
            }}
          />
        </div>
      )}
    </div>
  )
}

export default EditProductModal
