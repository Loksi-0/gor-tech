'use client'

import { useCms } from '@/api/query/cms/useCms'
import styles from './EditCms.module.scss'
import Skeleton from '@/components/Skeleton'
import EditableText from '@/components/EditableText'
import { useUpdateCms } from '@/api/query/cms/useUpdateCms'
import EditableList from '@/components/EditableList'
import EditableImage from '@/components/EditableImage'

const EditCms = () => {
  const { data: cms } = useCms()
  const { mutate: update } = useUpdateCms()

  if (!cms) {
    return (
      <div className={styles.skeleton}>
        <Skeleton
          height={50}
          width={150}
        />
        <Skeleton
          height={50}
          width={200}
        />
        <Skeleton
          height={300}
          width='100%'
        />
        <Skeleton
          height={450}
          width='100%'
        />
      </div>
    )
  }

  return (
    <div className={styles.edit}>
      <EditableImage
        label='Изменить заставку'
        defaultSrc={cms.heroImage}
        onChange={({ image, imageName }) => {
          update({
            image,
            imageName
          })
        }}
      />
      <div className={styles.edit__item}>
        <p>Контактный телефон</p>
        <EditableText
          className='h4'
          mask='8 (000) 000-00-00'
          onSubmit={(data) => {
            update({
              data: {
                phone: data
              }
            })
          }}
          defaultValue={cms.phone}
        />
      </div>
      <div className={styles.edit__item}>
        <p>Контактный email</p>
        <EditableText
          className='h4'
          onSubmit={(data) => {
            update({
              data: {
                email: data
              }
            })
          }}
          defaultValue={cms.email}
        />
      </div>
      <div className={styles.edit__item}>
        <p>Преимущества</p>
        <EditableList
          defaultValue={cms.advantages}
          placeholder='преимущество'
          onChange={(data) => {
            update({
              data: {
                advantages: data
              }
            })
          }}
        />
      </div>
      <div className={styles.edit__item}>
        <p>Доступные города</p>
        <EditableList
          defaultValue={cms.cities}
          placeholder='город'
          onChange={(data) => {
            update({
              data: {
                cities: data
              }
            })
          }}
        />
      </div>
    </div>
  )
}

export default EditCms
