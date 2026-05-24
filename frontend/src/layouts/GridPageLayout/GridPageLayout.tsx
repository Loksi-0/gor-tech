'use client'

import Button from '@/components/Button'
import styles from './GridPageLayout.module.scss'
import { useState, type FC, type PropsWithChildren } from 'react'
import Modal from '@/components/Modal'
import { closeModal, openModal } from '@/shared/functions/manageModal'

type GridPageLayoutProps = PropsWithChildren<{
  buttonText: string
  modalTitle: string
  modal: FC
}>

const GridPageLayout = (props: GridPageLayoutProps) => {
  const { buttonText, modalTitle, modal: CreateModal, children } = props
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  return (
    <div className={styles.page}>
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => {
          closeModal(setIsCreateModalOpen)
        }}
        title={modalTitle}
      >
        <CreateModal />
      </Modal>
      <header className={styles.page__header}>
        <Button
          color='filled'
          onClick={() => {
            openModal(setIsCreateModalOpen)
          }}
        >
          {buttonText}
        </Button>
      </header>
      <div className={styles.page__body}>{children}</div>
    </div>
  )
}

export default GridPageLayout
