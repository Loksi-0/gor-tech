'use client'

import EditableText from '@/components/EditableText'
import styles from './EditModal.module.scss'
import { useMe } from '@/api/query/auth/useMe'
import { useUpdateUser } from '@/api/query/user/useUpdateUser'
import Button from '@/components/Button'
import { useState } from 'react'
import Modal from '@/components/Modal'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import ChangePasswordModal from '../ChangePasswordModal/ChangePasswordModal'
import TypeTile from './TypeTile/TypeTile'
import cx from 'clsx'

const EditModal = () => {
  const { data: user } = useMe()
  const { mutate: update } = useUpdateUser()
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)

  if (!user) {
    return null
  }

  return (
    <div className={styles.modal}>
      <Modal
        isOpen={isPasswordModalOpen}
        onClose={() => {
          closeModal(setIsPasswordModalOpen)
        }}
        title='Сменить пароль'
      >
        <ChangePasswordModal
          onSuccess={() => {
            closeModal(setIsPasswordModalOpen)
          }}
        />
      </Modal>
      <EditableText
        onSubmit={(val) => {
          update({ name: val })
        }}
        className='h4'
        defaultValue={user.name}
      />
      <ul className={styles.modal__list}>
        <li className={cx(styles.modal__item, styles.tile)}>
          <TypeTile />
        </li>
        {user.inn && (
          <li className={styles.modal__item}>
            <p className={styles.modal__name}>ИНН</p>
            <EditableText
              onSubmit={(val) => {
                update({ inn: val })
              }}
              defaultValue={user.inn}
            />
          </li>
        )}
        <li className={styles.modal__item}>
          <p className={styles.modal__name}>Телефон</p>
          <EditableText
            mask='0 (000) 000-00-00'
            onSubmit={(val) => {
              update({ phone: val })
            }}
            defaultValue={user.phone}
          />
        </li>
      </ul>
      <Button
        className={styles.modal__button}
        color='filled'
        onClick={() => {
          openModal(setIsPasswordModalOpen)
        }}
      >
        Сменить пароль
      </Button>
    </div>
  )
}

export default EditModal
