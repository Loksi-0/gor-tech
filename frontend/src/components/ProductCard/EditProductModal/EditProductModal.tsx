'use client'

import type { Product } from '@/types/entities'
import styles from './EditProductModal.module.scss'
import EditableImage from '@/components/EditableImage'
import { useUpdateProduct } from '@/api/query/product/useUpdateProduct'
import { useState } from 'react'
import EditableText from '@/components/EditableText'

const EditProductModal = ({ product }: { product: Product }) => {
  const [serverData, setServerData] = useState<Product | null>(null)
  const { mutate: update } = useUpdateProduct(product.id, setServerData)

  return (
    <div>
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
        onSubmit={(data) =>
          update({
            data: {
              name: data
            }
          })
        }
      />
    </div>
  )
}

export default EditProductModal
