'use client'

import Button from '@/components/Button'
import styles from './User.module.scss'
import { observer } from 'mobx-react-lite'
import UserSkeleton from './UserSkeleton/UserSkeleton'
import { useMe } from '@/api/query/auth/useMe'
import { toast } from 'sonner'
import useMedia from '@/shared/hooks/useMedia'
import Modal from '@/components/Modal'
import EditModal from './EditModal/EditModal'
import { useState } from 'react'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import { useRouter } from 'next/navigation'
import { PAGES } from '@/constants'
import LogoutButton from '@/components/LogoutButton'

const User = observer(() => {
  const { data: user, error } = useMe()
  const { isMobile, isMobileSmall } = useMedia()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const router = useRouter()

  if (!user) {
    return <UserSkeleton />
  }
  if (error) {
    toast.error('Ошибка при загрузке данных пользователя')
    return <UserSkeleton />
  }

  if (user.role !== 'user') {
    router.replace(PAGES.ADMIN)
  }

  return (
    <section className={styles.user}>
      <Modal
        isOpen={isModalOpen}
        title='Редактирование профиля'
        onClose={() => {
          closeModal(setIsModalOpen)
        }}
      >
        <EditModal />
      </Modal>
      <div className={styles.user__body}>
        <div className={styles.user__title}>
          <h1 className='h3'>{user.name}</h1>
          <p className={styles.user__type}>
            {user.type === 'individual' ? 'физлицо' : 'юрлицо'}
          </p>
        </div>
        <div className={styles.user__content}>
          {user.inn && (
            <p>
              <span className={styles.user__property}>ИНН</span>&nbsp;
              {user.inn}
            </p>
          )}
          <p>
            <span className={styles.user__property}>Email</span>&nbsp;
            {user.email}
          </p>
          <p>
            <span className={styles.user__property}>Телефон</span>&nbsp;
            {user.phone}
          </p>
        </div>
      </div>
      <div className={styles.user__buttons}>
        <Button
          color='filled'
          onClick={() => {
            openModal(setIsModalOpen)
          }}
        >
          {isMobile || isMobileSmall ? 'Ред. профиль' : 'Редактировать профиль'}
        </Button>
        <LogoutButton color='outlined'>Выйти из аккаунта</LogoutButton>
      </div>
    </section>
  )
})

export default User
