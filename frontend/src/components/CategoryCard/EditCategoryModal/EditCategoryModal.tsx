import EditableImage from '@/components/EditableImage'
import styles from './EditCategoryModal.module.scss'
import type { Category } from '@/types/entities'
import EditableText from '@/components/EditableText'
import { useUpdateCategory } from '@/api/query/category/useUpdateCategory'
import { useState } from 'react'

const EditCategoryModal = ({ category }: { category: Category }) => {
  const [serverData, setServerData] = useState<Category | null>(null)
  const { mutate: update } = useUpdateCategory(category.id, setServerData)

  return (
    <div className={styles.modal}>
      <EditableImage
        defaultSrc={serverData?.image || category.image}
        label='Изменить картинку'
        onChange={(d) => {
          update({ image: d.image, imageName: d.imageName })
        }}
      />
      <EditableText
        className='h4'
        defaultValue={category.name}
        onSubmit={(d) => {
          update({ name: d })
        }}
      />
    </div>
  )
}

export default EditCategoryModal
