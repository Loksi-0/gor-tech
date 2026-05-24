'use client'

import Button from '@/components/Button'
import styles from './CategoryCard.module.scss'

import type { Category } from '@/types/entities'
import Image from 'next/image'
import { PAGES } from '@/constants'
import { useState } from 'react'
import Modal from '../Modal'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import EditCategoryModal from './EditCategoryModal/EditCategoryModal'
import { useRemoveCategory } from '@/api/query/category/useRemoveCategory'
import { confirmStore } from '@/stores/confirm.store'

type CategoryCardProps = {
  content: Category
  editable?: boolean
}

const CategoryCard = (props: CategoryCardProps) => {
  const { content, editable = false } = props

  const [isModalOpen, setIsModalOpen] = useState(false)
  const { mutate: remove, isPending: isRemovePending } = useRemoveCategory()

  const onRemove = async () => {
    const isConfirmed = await confirmStore.ask({
      title: 'Удалить категорию?',
      subtitle:
        'Техника, подвязанная к этой категории, не будет удалена, но не будет видна для пользователей',
      buttonText: 'Удалить'
    })

    if (!isConfirmed) {
      return
    }

    remove(content.id)
  }

  return (
    <div className={styles.card}>
      {editable && (
        <Modal
          title='Редактирование категории'
          isOpen={isModalOpen}
          onClose={() => {
            closeModal(setIsModalOpen)
          }}
        >
          <EditCategoryModal category={content} />
        </Modal>
      )}
      <div className={styles.card__inner}>
        <Image
          className={styles.card__image}
          src={content.image}
          width={250}
          height={150}
          alt=''
          draggable={false}
        />
        <div className={styles.card__body}>
          <h3>{content.name}</h3>
          <div className={styles.card__buttons}>
            {editable ? (
              <>
                <Button
                  color='filled'
                  onClick={() => {
                    openModal(setIsModalOpen)
                  }}
                  small
                >
                  Изменить
                </Button>
                <Button
                  color='redPale'
                  onClick={() => {
                    void onRemove()
                  }}
                  loading={isRemovePending}
                  small
                >
                  Удалить
                </Button>
              </>
            ) : (
              <Button
                color='filled'
                navigate={`${PAGES.CATALOG}?category=${content.slug}`}
                small
              >
                Посмотреть каталог
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CategoryCard
